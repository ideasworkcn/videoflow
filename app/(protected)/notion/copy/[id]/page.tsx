'use client'

import { useEffect, useState } from 'react'
import { VmsCopy } from '@/types/Model'
import { useParams, useRouter } from 'next/navigation'
import { toast } from '@/hooks/use-toast'
import ReactMarkdown from 'react-markdown'

export default function CopyEditPage() {
  const { id } = useParams()
  const router = useRouter()
  const [copy, setCopy] = useState<VmsCopy | null>(null)
  const [loading, setLoading] = useState(true)

  const fetchCopy = async () => {
    try {
      const token = localStorage.getItem('token')
      const response = await fetch(`/api/copy/${id}`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })
      
      if (!response.ok) {
        throw new Error('Failed to fetch copy details')
      }
      
      const data = await response.json()
      setCopy(data)
      
      toast({
        title: '数据获取成功',
        description: '文案详情已加载',
      })
    } catch (error) {
      console.error('Error fetching copy:', error)
      toast({
        title: '数据获取失败',
        description: error instanceof Error ? error.message : '未知错误',
        variant: 'destructive'
      })
    } finally {
      setLoading(false)
    }
  }


  useEffect(() => {
    if (id) {
      fetchCopy()
    }
  }, [id])

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
      </div>
    )
  }

  if (!copy) {
    return <div>未找到文案</div>
  }

  return (
    <>
    <style>{`
      0 
        article {
          position: absolute;
          left: 0;
          top: 0;
          width: 100%;
          padding: 0 2cm;
        }
      }
    `}</style>
   
    <div className="w-full px-4 py-8">
      <div className="flex justify-end mb-8 mr-4">
        <button
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
          onClick={() => window.print()}
        >
          打印
        </button>
      </div>
      
      <article className="prose prose-slate lg:prose-lg px-4 max-w-5xl mx-auto">
        <ReactMarkdown>{copy.rich_content || ''}</ReactMarkdown>
      </article>
    </div>
  </>
  )
}