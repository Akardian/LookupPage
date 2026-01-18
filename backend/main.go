package main

import (
    "log"
    "net/http"
    "lookup/routes"
)

func main() {
    // API routes for htmx
    routes.RegisterRoutes()
    routes.RegisterStaticRoutes()

    // Start server
    log.Println("Server starting on http://localhost:8080")
    if err := http.ListenAndServe(":8080", nil); err != nil {
        log.Fatal(err)
    }
}
