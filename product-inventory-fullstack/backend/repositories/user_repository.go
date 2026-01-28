package repositories

import (
	"database/sql"
	"inventory-app/interfaces"
	"inventory-app/models"
)

type UserPostgresRepo struct {
	DB *sql.DB
}

func NewUserRepo(db *sql.DB) interfaces.UserRepository {
	return &UserPostgresRepo{DB: db}
}

func (r *UserPostgresRepo) Create(u *models.User) error {
	return r.DB.QueryRow(
		`INSERT INTO users (name, email, password_hash) 
		 VALUES ($1, $2, $3) 
		 RETURNING id, created_at, updated_at`,
		u.Name, u.Email, u.PasswordHash,
	).Scan(&u.ID, &u.CreatedAt, &u.UpdatedAt)
}

func (r *UserPostgresRepo) GetByEmail(email string) (*models.User, error) {
	var u models.User
	err := r.DB.QueryRow(
		`SELECT id, name, email, password_hash, created_at, updated_at 
		 FROM users WHERE email = $1`,
		email,
	).Scan(&u.ID, &u.Name, &u.Email, &u.PasswordHash, &u.CreatedAt, &u.UpdatedAt)

	if err != nil {
		return nil, err
	}
	return &u, nil
}

func (r *UserPostgresRepo) GetByID(id int) (*models.User, error) {
	var u models.User
	err := r.DB.QueryRow(
		`SELECT id, name, email, password_hash, created_at, updated_at 
		 FROM users WHERE id = $1`,
		id,
	).Scan(&u.ID, &u.Name, &u.Email, &u.PasswordHash, &u.CreatedAt, &u.UpdatedAt)

	if err != nil {
		return nil, err
	}
	return &u, nil
}
