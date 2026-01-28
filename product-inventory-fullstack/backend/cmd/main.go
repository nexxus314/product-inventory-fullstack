package main

import (
	"database/sql"
	"fmt"
	"log"
	"os"
	"time"

	"inventory-app/handlers"
	"inventory-app/repositories"
	"inventory-app/routes"
	"inventory-app/services"

	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
	_ "github.com/lib/pq"
)

func main() {

	dbHost := os.Getenv("DATABASE_HOST")
	dbPort := os.Getenv("DATABASE_PORT")
	dbUser := os.Getenv("DATABASE_USER")
	dbPassword := os.Getenv("DATABASE_PASSWORD")
	dbName := os.Getenv("DATABASE_NAME")
	dbSSL := os.Getenv("DATABASE_SSLMODE")

	if dbSSL == "" {
		dbSSL = "require"
	}

	connStr := fmt.Sprintf(
		"postgres://%s:%s@%s:%s/%s?sslmode=%s",
		dbUser,
		dbPassword,
		dbHost,
		dbPort,
		dbName,
		dbSSL,
	)

	db, err := sql.Open("postgres", connStr)
	if err != nil {
		log.Fatal(err)
	}
	defer db.Close()

	// Test database connection
	if err := db.Ping(); err != nil {
		log.Fatal("Cannot connect to database:", err)
	}

	// Initialize repositories
	userRepo := repositories.NewUserRepo(db)
	productRepo := repositories.NewProductRepo(db)
	categoryRepo := repositories.NewCategoryRepo(db)

	// Initialize services
	userService := services.NewUserService(userRepo)
	productService := services.NewProductService(productRepo, categoryRepo)
	categoryService := services.NewCategoryService(categoryRepo)

	// Initialize handlers
	authHandler := handlers.NewAuthHandler(userService)
	productHandler := handlers.NewProductHandler(productService)
	categoryHandler := handlers.NewCategoryHandler(categoryService)

	// Setup Gin
	gin.SetMode(gin.ReleaseMode)
	r := gin.Default()
	r.SetTrustedProxies(nil)

	// Setup CORS middleware
	r.Use(cors.New(cors.Config{
		AllowOrigins:     []string{"https://product-inventory-bvec.vercel.app", "https://product-inventory-five.vercel.app"},
		AllowMethods:     []string{"GET", "POST", "PUT", "DELETE", "OPTIONS"},
		AllowHeaders:     []string{"Content-Type", "Authorization"},
		ExposeHeaders:    []string{"Content-Length"},
		AllowCredentials: true,
		MaxAge:           12 * time.Hour,
	}))

	r.OPTIONS("/*path", func(c *gin.Context) {
		c.Status(204)
	})

	// Setup routes
	routes.SetupRoutes(r, authHandler, productHandler, categoryHandler)

	log.Println("Server running on :8080")
	log.Println("Use POST /api/auth/signup to create a new user")
	log.Println("Use POST /api/auth/login to get authentication token")
	r.Run(":8080")
}
