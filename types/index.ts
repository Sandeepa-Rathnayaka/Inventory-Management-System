export interface InventoryItem {
  id: string
  item_name: string
  weight: number
  quantity: number
  price: number
  total_amount: number
  created_at: string
  updated_at: string
}

export interface EquipmentItem {
  id: string
  equipment_name: string
  quantity: number
  price: number
  total_amount: number
  warranty_period: string
  created_at: string
  updated_at: string
}

export interface InventoryFormData {
  item_name: string
  weight: number
  quantity: number
  price: number
}

export interface EquipmentFormData {
  equipment_name: string
  quantity: number
  price: number
  warranty_period: string
}