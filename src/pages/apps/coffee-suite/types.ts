export interface DrinkLayer {
  kind: string
  name: string
  amount: number
  ounces: number
}

export interface DrinkData {
  name: string
  vessel: string
  vesselTitle: string
  capacity: number
  iced: boolean
  calories: number
  caffeine: number
  layers: DrinkLayer[]
  ticket: [string, string][]
}
