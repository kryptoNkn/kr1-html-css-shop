package marketplace
import "strings"

// Promo — результат проверки кода на сумму товаров в рублях.
type Promo struct {
	Valid    bool
	Discount int
	Message  string
}

// ApplyPromo считает скидку ORIELLE.
// LUMIERE10 — 10% от суммы. MAISON1500 — 1 500 ₽, если сумма от 8 000 ₽.
func ApplyPromo(code string, goodsTotal int) Promo {
	code = strings.ToUpper(strings.TrimSpace(code))
	switch code {
	case "":
		return Promo{}
	case "LUMIERE10":
		return Promo{Valid: true, Discount: goodsTotal / 10, Message: "Скидка 10% по коду LUMIERE10"}
	case "MAISON1500":
		if goodsTotal < 8000 {
			return Promo{Message: "Код MAISON1500 действует от 8 000 ₽"}
		}
		return Promo{Valid: true, Discount: 1500, Message: "Скидка 1 500 ₽ по коду MAISON1500"}
	default:
		return Promo{Message: "Такого промокода нет"}
	}
}

// DeliveryCost возвращает стоимость доставки в рублях.
// Курьер 490 ₽ и самовывоз 290 ₽ бесплатны от 8 000 ₽. Экспресс 990 ₽ всегда платный.
func DeliveryCost(method string, goodsTotal int) int {
	switch method {
	case "pickup":
		if goodsTotal >= 8000 {
			return 0
		}
		return 290
	case "express":
		return 990
	default:
		if goodsTotal >= 8000 {
			return 0
		}
		return 490
	}
}