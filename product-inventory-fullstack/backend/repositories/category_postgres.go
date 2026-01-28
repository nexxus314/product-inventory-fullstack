package repositories

import (
	"database/sql"
	"inventory-app/interfaces"
	"inventory-app/models"
)

type CategoryPostgresRepo struct {
	DB *sql.DB
}

func NewCategoryRepo(db *sql.DB) interfaces.CategoryRepository {
	return &CategoryPostgresRepo{DB: db}
}

func (r *CategoryPostgresRepo) Create(c *models.Category) error {
	return r.DB.QueryRow(
		`INSERT INTO categories (name, user_id) 
		 VALUES ($1, $2) 
		 RETURNING id, created_at`,
		c.Name, c.UserID,
	).Scan(&c.ID, &c.CreatedAt)
}

func (r *CategoryPostgresRepo) GetAll(userID int) ([]models.Category, error) {
	rows, err := r.DB.Query(
		`SELECT id, name, user_id, created_at 
		 FROM categories 
		 WHERE user_id = $1 
		 ORDER BY name`,
		userID,
	)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var categories []models.Category
	for rows.Next() {
		var c models.Category
		if err := rows.Scan(&c.ID, &c.Name, &c.UserID, &c.CreatedAt); err != nil {
			return nil, err
		}
		categories = append(categories, c)
	}
	return categories, rows.Err()
}

func (r *CategoryPostgresRepo) GetByID(id int, userID int) (*models.Category, error) {
	var c models.Category
	err := r.DB.QueryRow(
		`SELECT id, name, user_id, created_at 
		 FROM categories 
		 WHERE id = $1 AND user_id = $2`,
		id, userID,
	).Scan(&c.ID, &c.Name, &c.UserID, &c.CreatedAt)
	
	if err != nil {
		return nil, err
	}
	return &c, nil
}

func (r *CategoryPostgresRepo) CountByUserID(userID int) (int, error) {
	var count int
	err := r.DB.QueryRow(
		`SELECT COUNT(*) FROM categories WHERE user_id = $1`,
		userID,
	).Scan(&count)
	return count, err
}