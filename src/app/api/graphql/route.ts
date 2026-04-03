import { ApolloServer } from '@apollo/server';
import { startServerAndCreateNextHandler } from '@as-integrations/next';
import { NextRequest } from 'next/server';

const typeDefs = `#graphql
  type Product {
    id: ID!
    name: String!
    category: String!
    price: Float!
    stock: Int!
    status: String!
  }

  type DashboardStats {
    totalProducts: Int!
    lowStock: Int!
    totalValue: Float!
  }

  type Query {
    getProducts: [Product!]!
    getDashboardStats: DashboardStats!
  }

  type Mutation {
    addProduct(name: String!, category: String!, price: Float!, stock: Int!, status: String!): Product!
    updateProduct(id: ID!, name: String, category: String, price: Float, stock: Int, status: String): Product!
  }
`;

// Mock initial data
let products = [
  { id: '1', name: 'Arabica Coffee Beans', category: 'Agriculture', price: 4.5, stock: 1200, status: 'In Stock' },
  { id: '2', name: 'Raw Gold Ounce', category: 'Metals', price: 1950.0, stock: 45, status: 'In Stock' },
  { id: '3', name: 'Grade A Wheat', category: 'Agriculture', price: 0.8, stock: 5000, status: 'Low Stock' },
  { id: '4', name: 'Brent Crude Oil (Barrel)', category: 'Energy', price: 82.5, stock: 300, status: 'In Stock' },
];

const resolvers = {
  Query: {
    getProducts: () => products,
    getDashboardStats: () => {
      const totalProducts = products.length;
      const lowStock = products.filter(p => p.status === 'Low Stock' || p.stock < 100).length;
      const totalValue = products.reduce((acc, p) => acc + (p.price * p.stock), 0);
      return { totalProducts, lowStock, totalValue };
    }
  },
  Mutation: {
    addProduct: (_: any, args: any) => {
      const newProduct = {
        id: String(products.length + 1),
        name: args.name,
        category: args.category,
        price: args.price,
        stock: args.stock,
        status: args.status
      };
      products.push(newProduct);
      return newProduct;
    },
    updateProduct: (_: any, args: any) => {
      const index = products.findIndex(p => p.id === args.id);
      if (index === -1) throw new Error('Product not found');
      
      const updated = { ...products[index], ...args };
      products[index] = updated;
      return updated;
    }
  }
};

const server = new ApolloServer({
  typeDefs,
  resolvers,
});

const handler = startServerAndCreateNextHandler<NextRequest>(server);

export { handler as GET, handler as POST };
