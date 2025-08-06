

export type Cloth = {
  id : number
  image: string
  description: string
  price: number
  name: string
}

export type CartItem = Cloth & {

  quantity: number
}

export type ClothID = Cloth['id']