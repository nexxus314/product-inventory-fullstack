package repositories

import (
	"database/sql"
	"inventory-app/interfaces"
	"inventory-app/models"
)

type ProductPostgresRepo struct {
	DB *sql.DB
}

func NewProductRepo(db *sql.DB) interfaces.ProductRepository {
	return &ProductPostgresRepo{DB: db}
}

func (r *ProductPostgresRepo) Create(p *models.Product) error {
	return r.DB.QueryRow(
		`INSERT INTO products (name, category_id, price, quantity, sku, user_id)
		 VALUES ($1, $2, $3, $4, $5, $6) 
		 RETURNING id, created_at, updated_at`,
		p.Name, p.Category.ID, p.Price, p.Quantity, p.SKU, p.UserID,
	).Scan(&p.ID, &p.CreatedAt, &p.UpdatedAt)
}

func (r *ProductPostgresRepo) Update(p *models.Product) error {
	_, err := r.DB.Exec(
		`UPDATE products 
		 SET name = $1, price = $2, quantity = $3, updated_at = NOW() 
		 WHERE id = $4 AND user_id = $5`,
		p.Name, p.Price, p.Quantity, p.ID, p.UserID,
	)
	return err
}

func (r *ProductPostgresRepo) Delete(id int, userID int) error {
	_, err := r.DB.Exec(
		`DELETE FROM products WHERE id = $1 AND user_id = $2`,
		id, userID,
	)
	return err
}

func (r *ProductPostgresRepo) GetAll(userID int) ([]models.Product, error) {
	rows, err := r.DB.Query(`
		SELECT p.id, p.name, p.price, p.quantity, p.sku, p.user_id, 
		       p.created_at, p.updated_at, c.id, c.name
		FROM products p
		LEFT JOIN categories c ON p.category_id = c.id
		WHERE p.user_id = $1
		ORDER BY p.name
	`, userID)

	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var products []models.Product
	for rows.Next() {
		var p models.Product
		var catID sql.NullInt64
		var catName sql.NullString

		err := rows.Scan(
			&p.ID, &p.Name, &p.Price, &p.Quantity, &p.SKU, &p.UserID,
			&p.CreatedAt, &p.UpdatedAt, &catID, &catName,
		)
		if err != nil {
			return nil, err
		}

		if catID.Valid {
			p.Category.ID = int(catID.Int64)
			p.Category.Name = catName.String
		}

		products = append(products, p)
	}
	return products, rows.Err()
}

func (r *ProductPostgresRepo) Search(name, category string, userID int) ([]models.Product, error) {
	rows, err := r.DB.Query(`
		SELECT p.id, p.name, p.price, p.quantity, p.sku, p.user_id, p.created_at, p.updated_at, c.id, c.name, c.user_id, c.created_at
        FROM products p
        LEFT JOIN categories c ON p.category_id = c.id
		WHERE p.user_id = $3
		AND p.name ILIKE '%'||$1||'%' 
		AND (c.name ILIKE '%'||$2||'%' OR $2 = '')
		ORDER BY p.name
	`, name, category, userID)

	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var products []models.Product
	for rows.Next() {
		var p models.Product
		var catID sql.NullInt64
		var catName sql.NullString
		var catUserID sql.NullInt64
		var catCreatedAt sql.NullTime

		err := rows.Scan(
			&p.ID, &p.Name, &p.Price, &p.Quantity, &p.SKU, &p.UserID,
			&p.CreatedAt, &p.UpdatedAt,
			&catID, &catName, &catUserID, &catCreatedAt,
		)

		if err != nil {
			return nil, err
		}

		if catID.Valid {
			p.Category.ID = int(catID.Int64)
			p.Category.Name = catName.String

			if catUserID.Valid {
				p.Category.UserID = int(catUserID.Int64)
			}
			if catCreatedAt.Valid {
				p.Category.CreatedAt = catCreatedAt.Time
			}
		}

		products = append(products, p)
	}
	return products, rows.Err()
}

func (r *ProductPostgresRepo) LowStock(userID int) ([]models.Product, error) {
	rows, err := r.DB.Query(`
		SELECT p.id, p.name, p.price, p.quantity, p.sku, p.user_id, 
		       p.created_at, p.updated_at, c.id, c.name
		FROM products p
		LEFT JOIN categories c ON p.category_id = c.id
		WHERE p.user_id = $1 AND p.quantity < 5
		ORDER BY p.quantity ASC, p.name
	`, userID)

	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var products []models.Product
	for rows.Next() {
		var p models.Product
		var catID sql.NullInt64
		var catName sql.NullString

		err := rows.Scan(
			&p.ID, &p.Name, &p.Price, &p.Quantity, &p.SKU, &p.UserID,
			&p.CreatedAt, &p.UpdatedAt, &catID, &catName,
		)
		if err != nil {
			return nil, err
		}

		if catID.Valid {
			p.Category.ID = int(catID.Int64)
			p.Category.Name = catName.String
		}

		products = append(products, p)
	}
	return products, rows.Err()
}
