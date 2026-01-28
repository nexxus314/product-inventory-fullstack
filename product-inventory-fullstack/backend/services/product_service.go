package services

import (
	"errors"
	"inventory-app/interfaces"
	"inventory-app/models"
)

type ProductService struct {
	repo         interfaces.ProductRepository
	categoryRepo interfaces.CategoryRepository
}

func NewProductService(r interfaces.ProductRepository, cr interfaces.CategoryRepository) *ProductService {
	return &ProductService{
		repo:         r,
		categoryRepo: cr,
	}
}

func (s *ProductService) Add(p *models.Product) error {
	count, err := s.categoryRepo.CountByUserID(p.UserID)
	if err != nil {
		return err
	}
	if count == 0 {
		return errors.New("cannot add product: you must create at least one category first")
	}

	category, err := s.categoryRepo.GetByID(p.Category.ID, p.UserID)
	if err != nil {
		return errors.New("category not found or does not belong to you")
	}
	p.Category = *category

	return s.repo.Create(p)
}

func (s *ProductService) Update(p *models.Product) error {
	return s.repo.Update(p)
}

func (s *ProductService) Delete(id int, userID int) error {
	return s.repo.Delete(id, userID)
}

func (s *ProductService) All(userID int) ([]models.Product, error) {
	return s.repo.GetAll(userID)
}

func (s *ProductService) Search(name, category string, userID int) ([]models.Product, error) {
	return s.repo.Search(name, category, userID)
}

func (s *ProductService) LowStock(userID int) ([]models.Product, error) {
	return s.repo.LowStock(userID)
}