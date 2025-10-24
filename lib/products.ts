export type Product = {
  id: number
  name: string
  price: string
  image?: string
  description?: string
}

export const products: Product[] = [
  { id: 1, name: "Black Pepper", price: "$12", image: "/1.png?height=300&width=300" },
  { id: 2, name: "Cinnamon", price: "$10", image: "/2.png?height=300&width=300" },
  { id: 3, name: "Green Cardamom", price: "$15", image: "/3.png?height=300&width=300" },
  { id: 4, name: "White Pepper", price: "$11", image: "/4.png?height=300&width=300" },
  { id: 5, name: "Fennel", price: "$9", image: "/5.png?height=300&width=300" },
  { id: 6, name: "Cloves", price: "$14", image: "/6.png?height=300&width=300" },
  { id: 7, name: "Turmeric", price: "$8", image: "/7.png?height=300&width=300" },
  { id: 8, name: "Coriander", price: "$7", image: "/8.png?height=300&width=300" },
  { id: 9, name: "Cumin", price: "$6", image: "/9.png?height=300&width=300" },
  { id: 10, name: "Nutmeg", price: "$13", image: "/10.png?height=300&width=300" },
  { id: 11, name: "Paprika", price: "$11", image: "/11.png?height=300&width=300" },
  { id: 12, name: "Mustard Seed", price: "$5", image: "/12.png?height=300&width=300" },
  { id: 13, name: "Bay Leaf", price: "$4", image: "/13.png?height=300&width=300" },
  { id: 14, name: "Saffron", price: "$80", image: "/14.png?height=300&width=300" },
  { id: 15, name: "Star Anise", price: "$9", image: "/15.png?height=300&width=300" },
  { id: 16, name: "Fenugreek", price: "$6", image: "/16.png?height=300&width=300" },
  { id: 17, name: "Black Cardamom", price: "$18", image: "/17.png?height=300&width=300" },
  { id: 18, name: "Chili Flakes", price: "$7", image: "/18.png?height=300&width=300" },
  { id: 19, name: "Curry Powder", price: "$10", image: "/19.png?height=300&width=300" },
  { id: 20, name: "Allspice", price: "$12", image: "/20.png?height=300&width=300" },
]
