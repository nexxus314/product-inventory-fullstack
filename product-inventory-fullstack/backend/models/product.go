package models

import "time"

type Product struct {
	ID        int       `json:"id"`
	Name      string    `json:"name" binding:"required"`
	Category  Category  `json:"category"`
	Price     float64   `json:"price" binding:"required,gt=0"`
	Quantity  int       `json:"quantity" binding:"gte=0"`
	SKU       string    `json:"sku" binding:"required"`
	UserID    int       `json:"user_id"`
	CreatedAt time.Time `json:"created_at"`
	UpdatedAt time.Time `json:"updated_at"`
}

func (p Product) StockStatus() string {
	if p.Quantity == 0 {
		return "OUT_OF_STOCK"
	}
	if p.Quantity < 5 {
		return "LOW_STOCK"
	}
	return "IN_STOCK"
}
