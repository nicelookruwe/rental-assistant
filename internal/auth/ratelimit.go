package auth

import (
	"encoding/json"
	"net"
	"net/http"
	"strings"
	"sync"
	"time"
)

// RateLimiter — простой ограничитель запросов для auth-endpoint'ов.
// Он предназначен для одного экземпляра API; для нескольких экземпляров
// нужен общий rate limit на уровне reverse proxy или Redis.
type RateLimiter struct {
	mu      sync.Mutex
	limit   int
	window  time.Duration
	clients map[string]rateState
}

type rateState struct {
	started time.Time
	count   int
}

func NewRateLimiter(limit int, window time.Duration) *RateLimiter {
	if limit <= 0 {
		limit = 10
	}
	if window <= 0 {
		window = time.Minute
	}
	return &RateLimiter{limit: limit, window: window, clients: make(map[string]rateState)}
}

// Handler ограничивает запросы по IP и пути, сохраняя одинаковый ответ для
// регистрации и входа, чтобы не раскрывать внутреннее состояние лимитера.
func (l *RateLimiter) Handler(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		key := clientIP(r) + " " + r.URL.Path
		now := time.Now()
		l.mu.Lock()
		state := l.clients[key]
		if state.started.IsZero() || now.Sub(state.started) >= l.window {
			state = rateState{started: now}
		}
		state.count++
		allowed := state.count <= l.limit
		l.clients[key] = state
		l.mu.Unlock()
		if !allowed {
			w.Header().Set("Retry-After", "60")
			w.Header().Set("Content-Type", "application/json; charset=utf-8")
			w.WriteHeader(http.StatusTooManyRequests)
			_ = json.NewEncoder(w).Encode(map[string]string{"error": "слишком много попыток, повторите позже"})
			return
		}
		next.ServeHTTP(w, r)
	})
}

func clientIP(r *http.Request) string {
	host, _, err := net.SplitHostPort(r.RemoteAddr)
	if err == nil && host != "" {
		return host
	}
	if i := strings.LastIndex(r.RemoteAddr, ":"); i > 0 {
		return r.RemoteAddr[:i]
	}
	return r.RemoteAddr
}
