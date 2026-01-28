package services

import (
	"inventory-app/interfaces"
	"inventory-app/models"
)

type CategoryService struct {
	repo interfaces.CategoryRepository
}

func NewCategoryService(r interfaces.CategoryRepository) *CategoryService {
	return &CategoryService{repo: r}
}

func (s *CategoryService) Add(c *models.Category) error {
	return s.repo.Create(c)
}

func (s *CategoryService) All(userID int) ([]models.Category, error) {
	return s.repo.GetAll(userID)
}

func (s *CategoryService) GetByID(id int, userID int) (*models.Category, error) {
	return s.repo.GetByID(id, userID)
}

func (s *CategoryService) HasCategories(userID int) (bool, error) {
	count, err := s.repo.CountByUserID(userID)
	if err != nil {
		return false, err
	}
	return count > 0, nil
}