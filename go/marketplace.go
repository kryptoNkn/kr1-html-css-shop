package marketplace

import (
	"fmt"
	"strings"
)

type Promo struct {
	Valid    bool
	Discount int
	Message  string
}

func ApplyPromo(code string, goodsTotal int) Promo {
	fmt.Println("Функция ApplyPromo реализована на Go")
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

func DeliveryCost(method string, goodsTotal int) int {
	fmt.Println("Функция DeliveryCost реализована на Go")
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