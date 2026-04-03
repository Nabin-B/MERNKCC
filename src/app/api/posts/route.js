import connectDB from '@/lib/mongodb'
import Post from '@/models/Post'

// GET all posts
export async function GET() {
  await connectDB()

  const posts = await Post.find().sort({ createdAt: -1 })

  return Response.json(posts)
}

// INSERT post
export async function POST(req) {
  await connectDB()

  const body = await req.json()

  const newPost = await Post.create({
    title: body.title,
    description: body.description,
  })

  return Response.json({
    message: 'Post inserted successfully',
    post: newPost,
  })
}