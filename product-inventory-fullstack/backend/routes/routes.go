package routes

import (
	"inventory-app/handlers"
	"inventory-app/middleware"

	"github.com/gin-gonic/gin"
)

func SetupRoutes(
	r *gin.Engine,
	authHandler *handlers.AuthHandler,
	productHandler *handlers.ProductHandler,
	categoryHandler *handlers.CategoryHandler,
) {
	api := r.Group("/api")
	{
		//these are public routes, no need to be authenticated
		auth := api.Group("/auth")
		{
			auth.POST("/signup", authHandler.Signup)
			auth.POST("/login", authHandler.Login)
		}

		//these are protected routes, need to be authenticated first
		protected := api.Group("")
		protected.Use(middleware.AuthMiddleware())
		{
			protected.GET("/profile", authHandler.GetProfile)

			protected.GET("/products", productHandler.GetAll)
			protected.GET("/products/search", productHandler.Search)
			protected.GET("/products/low-stock", productHandler.LowStock)
			protected.POST("/products/create", productHandler.Create)
			protected.PUT("/products/update", productHandler.Update)
			protected.DELETE("/products/delete", productHandler.Delete)

			protected.GET("/categories", categoryHandler.GetAll)
			protected.POST("/categories/create", categoryHandler.Create)
		}
	}

}
