package interfaces

import "inventory-app/models"

type ProductRepository interface {
	Create(*models.Product) error
	Update(*models.Product) error
	Delete(id int, userID int) error
	GetAll(userID int) ([]models.Product, error)
	Search(name string, category string, userID int) ([]models.Product, error)
	LowStock(userID int) ([]models.Product, error)
}