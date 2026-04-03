'use client'

import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'

export default function PostPage() {
  const [posts, setPosts] = useState([])

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm()

  const fetchPosts = async () => {
    try {
      const res = await fetch('/api/posts')
      const data = await res.json()
      setPosts(data)
    } catch (err) {
      console.error(err)
    }
  }

  useEffect(() => {
    fetchPosts()
  }, [])

  const onSubmit = async (data) => {
    try {
      const res = await fetch('/api/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      const result = await res.json()
      console.log(result)
      reset()
      fetchPosts()
    } catch (err) {
      console.error(err)
    }
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      {/* Page Title */}
      <h1 className="text-4xl md:text-5xl font-extrabold text-center mb-12 text-gray-900">
        Post Management
      </h1>

      {/* Add Post Form */}
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white shadow-lg rounded-3xl p-8 mb-12 border border-gray-200"
      >
        <h2 className="text-2xl md:text-3xl font-semibold mb-6 text-gray-800">
          Add New Post
        </h2>

        <div className="mb-5">
          <label className="block text-gray-700 font-medium mb-2">Title</label>
          <input
            type="text"
            placeholder="Enter post title"
            className="w-full border border-gray-300 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition shadow-sm"
            {...register('title', { required: 'Title is required' })}
          />
          {errors.title && (
            <p className="text-red-500 text-sm mt-1">{errors.title.message}</p>
          )}
        </div>

        <div className="mb-5">
          <label className="block text-gray-700 font-medium mb-2">Description</label>
          <textarea
            placeholder="Enter post description"
            className="w-full border border-gray-300 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition shadow-sm resize-none"
            rows="5"
            {...register('description', { required: 'Description is required' })}
          ></textarea>
          {errors.description && (
            <p className="text-red-500 text-sm mt-1">{errors.description.message}</p>
          )}
        </div>

        <button
          type="submit"
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl font-medium shadow-md transition-all w-full md:w-auto"
        >
          Add Post
        </button>
      </form>

      {/* List of Posts */}
      <div>
        <h2 className="text-3xl md:text-4xl font-semibold mb-6 text-gray-800">
          All Posts
        </h2>

        {posts.length === 0 ? (
          <p className="text-gray-500 text-center">No posts available</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <div
                key={post._id}
                className="bg-white p-6 rounded-2xl shadow-md border border-gray-200 hover:shadow-xl hover:-translate-y-1 transition transform cursor-pointer"
              >
                <h3 className="text-xl font-bold text-gray-900 mb-2">{post.title}</h3>
                <p className="text-gray-700">{post.description}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}