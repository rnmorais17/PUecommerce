// Etapa 1 - Definição das Models Base
interface ICategory {
  id: number
  name: string
}

// Interface que define o contrato de um produto
interface IProduct {
  id: number
  name: string
  price: number
  category: ICategory
}

// Implementacai ICategory
class Category implements ICategory {
  id: number
  name: string

  constructor(id: number, name: string) {
    this.id = id
    this.name = name
  }
}

// Implementa IProduct
class Product implements IProduct {
  id: number
  name: string
  price: number
  category: ICategory

  constructor(id: number, name: string, price: number, category: ICategory) {
    this.id = id
    this.name = name
    this.price = price
    this.category = category
  }
}

// Etapa 2 - Gerenciamento de Usuários (Roles)
enum Role {
  ADMIN    = 'ADMIN',
  CUSTOMER = 'CUSTOMER',
}

// Interface do usuário
interface IUser {
  id: number
  username: string
  email: string
  role: Role
}

// Implementa IUser
class User implements IUser {
  id: number
  username: string
  email: string
  role: Role

  constructor(id: number, username: string, email: string, role: Role) {
    this.id       = id
    this.username = username
    this.email    = email
    this.role     = role
  }
}

// Etapa 3 - Lógica do Carrinho (Cart)
interface CartItem {
  product: IProduct
  quantity: number
}

// Nenhum uso de "any"
class Cart {
  private items: CartItem[] = []
  addItem(product: IProduct, quantity: number): void {
    const existing = this.items.find((item) => item.product.id === product.id)

    if (existing) {
      existing.quantity += quantity
    } else {
      this.items.push({ product, quantity })
    }
  }

  removeItem(productId: number): void {
    this.items = this.items.filter((item) => item.product.id !== productId)
  }

  getTotalItems(): number {
    return this.items.reduce((total, item) => total + item.quantity, 0)
  }

  getFinalPrice(): number {
    return this.items.reduce(
      (total, item) => total + item.product.price * item.quantity,
      0
    )
  }

  getItems(): CartItem[] {
    return this.items
  }
}

