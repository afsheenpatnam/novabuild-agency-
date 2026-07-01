import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { name, email, service, budget, description } = body

    if (!name || !email || !description) {
      return NextResponse.json({ error: 'Name, email and description are required' }, { status: 400 })
    }

    if (process.env.MONGODB_URI) {
      const mongoose = await import('mongoose')
      if (mongoose.default.connection.readyState === 0) {
        await mongoose.default.connect(process.env.MONGODB_URI)
      }
      const Schema = mongoose.default.Schema
      const ContactSchema = new Schema({
        name: String, email: String, service: String,
        budget: String, description: String,
        createdAt: { type: Date, default: Date.now },
      })
      const Contact = mongoose.default.models.Contact || mongoose.default.model('Contact', ContactSchema)
      await Contact.create({ name, email, service, budget, description })
    }

    return NextResponse.json({ success: true }, { status: 201 })
  } catch (err) {
    console.error('Error:', err)
    return NextResponse.json({ error: 'Failed to send message' }, { status: 500 })
  }
}
