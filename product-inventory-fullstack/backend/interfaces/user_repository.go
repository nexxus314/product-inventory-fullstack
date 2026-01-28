package interfaces

import "inventory-app/models"

type UserRepository interface {
	Create(*models.User) error
	GetByEmail(email string) (*models.User, error)
	GetByID(id int) (*models.User, error)
}
