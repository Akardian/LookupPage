package routes

import (
    "net/http"
)

func RegisterStaticRoutes() {
    // Serve static files (HTML, CSS, JS)

	fs := http.FileServer(http.Dir("./../frontend/dist"))
    http.Handle("/", fs)

}
