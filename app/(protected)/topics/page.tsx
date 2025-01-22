'use client'

import { useEffect, useState } from 'react'
import { VmsTopic } from '@/types/Model'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import moment from 'moment'
import { Trash2, Edit } from 'lucide-react'
import { toast } from '@/hooks/use-toast'
import { useRouter } from 'next/navigation'


export default function TopicsPage() {
  const [topics, setTopics] = useState<VmsTopic[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editTopic, setEditTopic] = useState<VmsTopic | null>(null)
  const router = useRouter()

  const fetchTopics = async () => {
    try {
      const token = localStorage.getItem('token')
      const response = await fetch('/api/topic', {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      })
      
      if (!response.ok) {
        if (response.status === 401) {
          router.push('/login')
          toast({
            title: '登录信息过期',
            description: '请重新登录',
            variant: 'destructive'
          })
          localStorage.clear()
          return
        }
      }
      
      const data = await response.json()
      // Sort by created date descending with null check
      const sortedData = data.sort((a: VmsTopic, b: VmsTopic) => {
        const dateA = a.cjsj ? new Date(a.cjsj).getTime() : 0;
        const dateB = b.cjsj ? new Date(b.cjsj).getTime() : 0;
        return dateB - dateA;
      })
      setTopics(sortedData)
      toast({
        title: '数据获取成功',
        description: '话题列表已更新',
      })
    } catch (error) {
      console.error('Error fetching topics:', error)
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
    fetchTopics()
  }, [])

  const handleDelete = async (id: string) => {
    try {
      const token = localStorage.getItem('token')
      if (!id) {
        throw new Error('Topic ID is required for deletion')
      }
      const response = await fetch(`/api/topic/${id}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      })
      
      if (!response.ok) {
        throw new Error('Failed to delete topic')
      }
      
      // Optimistic update instead of refetching
      setTopics(prev => prev.filter(topic => topic.id !== id))
      toast({
        title: '删除成功',
        description: '话题已删除',
      })
    } catch (error) {
      console.error('Error deleting topic:', error)
      toast({
        title: '删除失败',
        description: error instanceof Error ? error.message : '未知错误',
        variant: 'destructive'
      })
      // Revert if error occurs
      fetchTopics()
    }
  }

  const handleEdit = (topic: VmsTopic) => {
    setEditTopic(topic)
    setShowForm(true)
  }

  const handleSubmit = async (topic: VmsTopic) => {
    try {
      const token = localStorage.getItem('token')
      const method = topic.id ? 'PUT' : 'POST'
      const url = topic.id ? `/api/topic` : '/api/topic'
      console.log(FormData)
      
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(topic)
      })
      
      if (!response.ok) {
        throw new Error(`Failed to ${topic.id ? 'update' : 'create'} topic`)
      }
      
      const updatedTopic = await response.json()
      
      // Optimistic update
      if (topic.id) {
        setTopics(prev => 
          prev.map(t => t.id === topic.id ? updatedTopic : t)
        )
        toast({
          title: '更新成功',
          description: '话题已更新',
        })
      } else {
        setTopics(prev => [updatedTopic, ...prev])
        toast({
          title: '创建成功',
          description: '新话题已创建',
        })
      }
      
      setShowForm(false)
      setEditTopic(null)
    } catch (error) {
      console.error('Error submitting topic:', error)
      toast({
        title: '操作失败',
        description: error instanceof Error ? error.message : '未知错误',
        variant: 'destructive'
      })
      // Revert if error occurs
      fetchTopics()
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
      </div>
    )
  }

  return (
    <div className="container mx-auto py-10">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Topics</h1>
        <Button onClick={() => setShowForm(true)}>Add Topic</Button>
      </div>

      <Dialog open={showForm} onOpenChange={(open: boolean) => {
        if (!open) {
          setShowForm(false)
          setEditTopic(null)
        }
      }}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>{editTopic ? '编辑话题' : '新建话题'}</DialogTitle>
          </DialogHeader>
          <TopicForm 
            onCancel={() => {
              setShowForm(false)
              setEditTopic(null)
            }}
            onSubmit={handleSubmit}
            topic={editTopic}
          />
        </DialogContent>
      </Dialog>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-2/10">Name</TableHead>
            <TableHead className="w-3/10">Target</TableHead>
            <TableHead className="w-1/10">Status</TableHead>
            <TableHead className="w-1/10">Created At</TableHead>
            <TableHead className="w-1/10">Progress</TableHead>
            <TableHead className="w-2/10">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {topics?.map((topic) => {
            const createdDate = topic.cjsj ? moment(topic.cjsj).format('YYYY-MM-DD') : 'N/A'
            const copyProgress = `${topic.copy_finished_num}/${topic.copy_num}`
            
            return (
              <TableRow key={topic.id}>
                <TableCell>
                  <Button 
                    variant="link" 
                    className="p-0 text-left"
                    onClick={() => window.open(`/topics/${topic.id}`, '_blank')}
                  >
                    {topic.name || 'N/A'}
                  </Button>
                </TableCell>
                <TableCell>
                  {topic.target ? 
                    topic.target.length > 50 ? 
                      `${topic.target.substring(0, 50)}...` : 
                      topic.target : 
                    'N/A'}
                </TableCell>
                <TableCell>{topic.status }</TableCell>
                <TableCell>{createdDate}</TableCell>
                <TableCell>{copyProgress}</TableCell>
                <TableCell>
                  <div className="flex gap-2">
                    <Button 
                      variant="ghost" 
                      size="icon"
                      onClick={() => handleEdit(topic)}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="icon"
                      onClick={() => {
                        if (window.confirm('确定要删除这个话题吗？')) {
                          if (topic.id) {
                            handleDelete(topic.id)
                          } else {
                            console.error('Cannot delete topic without ID')
                          }
                        }
                      }}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            )
          })}
        </TableBody>
      </Table>
    </div>
  )
}


interface TopicFormProps {
  topic?: VmsTopic | null
  onCancel: () => void
  onSubmit: (topic: VmsTopic) => void
}

const TopicForm = ({ topic, onCancel, onSubmit }: TopicFormProps) => {
  const [formData, setFormData] = useState<VmsTopic>({
    id: topic?.id || '',
    name: topic?.name || '',
    target: topic?.target || '',
    status: topic?.status || '',
    copy_num: topic?.copy_num || 0,
    copy_finished_num: topic?.copy_finished_num || 0,
    cjsj: topic?.cjsj ? moment(topic.cjsj).toDate() : new Date()
  })

// Update the handleChange type to handle both input and select elements
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'number' ? Number(value) : value
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(formData)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="name" className="block mb-2">名称</label>
        <input
          id="name"
          name="name"
          type="text"
          value={formData.name}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />
      </div>
      <div>
        <label htmlFor="target" className="block mb-2">目标</label>
        <input
          id="target"
          name="target"
          type="text"
          value={formData.target}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />
      </div>
      <div>
        <label htmlFor="status" className="block mb-2">状态</label>
        <select
          id="status"
          name="status"
          value={formData.status}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        >
          <option value="To Do">To Do</option>
          <option value="In Progress">In Progress</option>
          <option value="Done">Done</option>
        </select>
      </div>
      <div className="flex justify-end gap-2">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
        >
          取消
        </Button>
        <Button type="submit">
          {topic ? '更新' : '创建'}
        </Button>
      </div>
    </form>
  )
}
