import { neon } from "@neondatabase/serverless"

// Initialize Neon database connection
const sql = neon(process.env.DATABASE_URL!)

export interface DatabaseUser {
  id: string
  name: string
  email: string
  phone?: string
  user_type: string
  email_verified: boolean
  password_hash: string
  created_at: Date
  updated_at: Date
}

export interface DatabaseProperty {
  id: string
  title: string
  description: string
  property_type: string
  price: number
  area: number
  area_unit: string
  location: string
  city: string
  state: string
  pincode: string
  images: string[]
  amenities: string[]
  featured: boolean
  status: string
  owner_id: string
  created_at: Date
  updated_at: Date
  views: number
}

export class DatabaseService {
  // User operations
  static async createUser(userData: {
    name: string
    email: string
    phone?: string
    userType: string
    passwordHash: string
  }): Promise<DatabaseUser> {
    const users = await sql`
      INSERT INTO users (name, email, phone, user_type, password_hash, email_verified)
      VALUES (${userData.name}, ${userData.email}, ${userData.phone || ""}, ${userData.userType}, ${userData.passwordHash}, false)
      RETURNING *
    `
    return users[0] as DatabaseUser
  }

  static async getUserById(id: string): Promise<DatabaseUser | null> {
    const users = await sql`
      SELECT * FROM users WHERE id = ${id}
    `
    return (users[0] as DatabaseUser) || null
  }

  static async getUserByEmail(email: string): Promise<DatabaseUser | null> {
    const users = await sql`
      SELECT * FROM users WHERE email = ${email}
    `
    return (users[0] as DatabaseUser) || null
  }

  static async updateUser(id: string, userData: Partial<DatabaseUser>): Promise<DatabaseUser | null> {
    const setClause = Object.keys(userData)
      .map((key) => `${key} = $${key}`)
      .join(", ")

    const users = await sql`
      UPDATE users 
      SET ${sql.unsafe(setClause)}, updated_at = NOW()
      WHERE id = ${id}
      RETURNING *
    `
    return (users[0] as DatabaseUser) || null
  }

  static async deleteUser(id: string): Promise<boolean> {
    const result = await sql`
      DELETE FROM users WHERE id = ${id}
    `
    return result.count > 0
  }

  // Property operations
  static async createProperty(propertyData: {
    title: string
    description: string
    propertyType: string
    price: number
    area: number
    areaUnit: string
    location: string
    city: string
    state: string
    pincode: string
    images: string[]
    amenities: string[]
    featured: boolean
    ownerId: string
  }): Promise<DatabaseProperty> {
    const properties = await sql`
      INSERT INTO properties (
        title, description, property_type, price, area, area_unit,
        location, city, state, pincode, images, amenities, featured, 
        status, owner_id, views
      )
      VALUES (
        ${propertyData.title}, ${propertyData.description}, ${propertyData.propertyType},
        ${propertyData.price}, ${propertyData.area}, ${propertyData.areaUnit},
        ${propertyData.location}, ${propertyData.city}, ${propertyData.state},
        ${propertyData.pincode}, ${JSON.stringify(propertyData.images)}, 
        ${JSON.stringify(propertyData.amenities)}, ${propertyData.featured},
        'active', ${propertyData.ownerId}, 0
      )
      RETURNING *
    `
    return properties[0] as DatabaseProperty
  }

  static async getPropertyById(id: string): Promise<DatabaseProperty | null> {
    const properties = await sql`
      SELECT * FROM properties WHERE id = ${id}
    `
    return (properties[0] as DatabaseProperty) || null
  }

  static async getAllProperties(): Promise<DatabaseProperty[]> {
    const properties = await sql`
      SELECT * FROM properties WHERE status = 'active' ORDER BY created_at DESC
    `
    return properties as DatabaseProperty[]
  }

  static async getPropertiesByOwner(ownerId: string): Promise<DatabaseProperty[]> {
    const properties = await sql`
      SELECT * FROM properties WHERE owner_id = ${ownerId} ORDER BY created_at DESC
    `
    return properties as DatabaseProperty[]
  }

  static async updateProperty(id: string, propertyData: Partial<DatabaseProperty>): Promise<DatabaseProperty | null> {
    const setClause = Object.keys(propertyData)
      .map((key) => `${key} = $${key}`)
      .join(", ")

    const properties = await sql`
      UPDATE properties 
      SET ${sql.unsafe(setClause)}, updated_at = NOW()
      WHERE id = ${id}
      RETURNING *
    `
    return (properties[0] as DatabaseProperty) || null
  }

  static async deleteProperty(id: string): Promise<boolean> {
    const result = await sql`
      DELETE FROM properties WHERE id = ${id}
    `
    return result.count > 0
  }

  static async incrementPropertyViews(id: string): Promise<void> {
    await sql`
      UPDATE properties 
      SET views = views + 1 
      WHERE id = ${id}
    `
  }

  static async searchProperties(filters: {
    location?: string
    propertyType?: string
    minPrice?: number
    maxPrice?: number
    minArea?: number
    maxArea?: number
  }): Promise<DatabaseProperty[]> {
    let query = sql`SELECT * FROM properties WHERE status = 'active'`

    if (filters.location) {
      query = sql`${query} AND (location ILIKE ${"%" + filters.location + "%"} OR city ILIKE ${"%" + filters.location + "%"} OR state ILIKE ${"%" + filters.location + "%"})`
    }

    if (filters.propertyType) {
      query = sql`${query} AND property_type = ${filters.propertyType}`
    }

    if (filters.minPrice) {
      query = sql`${query} AND price >= ${filters.minPrice}`
    }

    if (filters.maxPrice) {
      query = sql`${query} AND price <= ${filters.maxPrice}`
    }

    if (filters.minArea) {
      query = sql`${query} AND area >= ${filters.minArea}`
    }

    if (filters.maxArea) {
      query = sql`${query} AND area <= ${filters.maxArea}`
    }

    query = sql`${query} ORDER BY created_at DESC`

    const properties = await query
    return properties as DatabaseProperty[]
  }

  // Database health check
  static async healthCheck(): Promise<boolean> {
    try {
      await sql`SELECT 1`
      return true
    } catch (error) {
      console.error("Database health check failed:", error)
      return false
    }
  }

  // Initialize database tables
  static async initializeTables(): Promise<void> {
    try {
      // Create users table
      await sql`
        CREATE TABLE IF NOT EXISTS users (
          id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
          name VARCHAR(255) NOT NULL,
          email VARCHAR(255) UNIQUE NOT NULL,
          phone VARCHAR(20),
          user_type VARCHAR(50) NOT NULL DEFAULT 'individual',
          email_verified BOOLEAN DEFAULT FALSE,
          password_hash VARCHAR(255) NOT NULL,
          created_at TIMESTAMP DEFAULT NOW(),
          updated_at TIMESTAMP DEFAULT NOW()
        )
      `

      // Create properties table
      await sql`
        CREATE TABLE IF NOT EXISTS properties (
          id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
          title VARCHAR(255) NOT NULL,
          description TEXT,
          property_type VARCHAR(50) NOT NULL,
          price DECIMAL(15,2) NOT NULL,
          area DECIMAL(10,2) NOT NULL,
          area_unit VARCHAR(20) NOT NULL,
          location TEXT NOT NULL,
          city VARCHAR(100) NOT NULL,
          state VARCHAR(100) NOT NULL,
          pincode VARCHAR(10) NOT NULL,
          images JSONB DEFAULT '[]',
          amenities JSONB DEFAULT '[]',
          featured BOOLEAN DEFAULT FALSE,
          status VARCHAR(20) DEFAULT 'active',
          owner_id UUID REFERENCES users(id) ON DELETE CASCADE,
          views INTEGER DEFAULT 0,
          created_at TIMESTAMP DEFAULT NOW(),
          updated_at TIMESTAMP DEFAULT NOW()
        )
      `

      // Create indexes for better performance
      await sql`CREATE INDEX IF NOT EXISTS idx_properties_owner_id ON properties(owner_id)`
      await sql`CREATE INDEX IF NOT EXISTS idx_properties_property_type ON properties(property_type)`
      await sql`CREATE INDEX IF NOT EXISTS idx_properties_city ON properties(city)`
      await sql`CREATE INDEX IF NOT EXISTS idx_properties_state ON properties(state)`
      await sql`CREATE INDEX IF NOT EXISTS idx_properties_price ON properties(price)`
      await sql`CREATE INDEX IF NOT EXISTS idx_properties_created_at ON properties(created_at)`

      console.log("Database tables initialized successfully")
    } catch (error) {
      console.error("Failed to initialize database tables:", error)
      throw error
    }
  }
}
