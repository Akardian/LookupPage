package routes

import (
    "net/http"
    "lookup/handler"
)

func RegisterRoutes() {
    http.HandleFunc("/api/hello", handlers.HandleHello)
    http.HandleFunc("/api/data", handlers.HandleData)

    // Add more route groups as needed
    // http.HandleFunc("/api/users", handlers.HandleUsers)
    // http.HandleFunc("/api/products", handlers.HandleProducts)
}
