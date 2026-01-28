package interfaces

import "inventory-app/models"

type CategoryRepository interface {
	Create(*models.Category) error
	GetAll(userID int) ([]models.Category, error)
	GetByID(id int, userID int) (*models.Category, error)
	CountByUserID(userID int) (int, error)
}