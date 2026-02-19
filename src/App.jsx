import { useState, useEffect, useRef } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ScrollArea } from '@/components/ui/scroll-area'
import { CircleIcon, VideoIcon, SendIcon } from 'lucide-react'

export default function App() {
  const [viewerCount, setViewerCount] = useState(42)
  const [isLive, setIsLive] = useState(true)
  const [currentTime, setCurrentTime] = useState(new Date())
  const [messages, setMessages] = useState([
    { user: 'DonutLover', message: 'dutch apple pls 🤤' },
    { user: 'SprinkleQueen', message: "can someone help that boston cream??" },
    { user: 'Glazdnconfused', message: 'at work just watching donuts...' },
    { user: 'LtntDan', message: "isn't hash potato?" },
  ])
  const [newMessage, setNewMessage] = useState('')
  const chatEndRef = useRef(null)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
      setViewerCount((prev) => Math.max(0, prev + Math.floor(Math.random() * 5) - 2))
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      setMessages([...messages, { user: 'You', message: newMessage.trim() }])
      setNewMessage('')
    }
  }

  return (
    <div style={{ backgroundColor: '#F0F4F4' }} className="p-6 min-h-screen">
      <Card className="w-full max-w-3xl mx-auto" style={{ borderColor: '#3D7B7B' }}>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-2xl font-bold">
            <span style={{ color: '#C4356B' }}>DONUT</span>{' '}
            <span style={{ color: '#3D7B7B' }}>CAM</span>{' '}
            <span style={{ color: '#C4356B' }}>Live</span>
          </CardTitle>
          <Badge
            variant={isLive ? 'default' : 'secondary'}
            style={{ backgroundColor: '#C4356B', color: 'white' }}
            className="flex items-center space-x-1"
          >
            <CircleIcon className="h-2 w-2 fill-current animate-pulse" />
            <span>{isLive ? 'LIVE' : 'OFF AIR'}</span>
          </Badge>
        </CardHeader>
        <CardContent>
          <div
            className="relative aspect-video bg-gray-100 rounded-lg overflow-hidden"
            style={{ borderColor: '#3D7B7B', borderWidth: '2px' }}
          >
            <img
              src="/donut_case.jpg"
              alt="Donut case display showing various donuts including Double Chocolate Angel, Boston Cream, and Glazed varieties"
              className="w-full h-full object-cover"
            />
            <div
              className="absolute top-4 left-4 px-2 py-1 rounded-md flex items-center space-x-1"
              style={{ backgroundColor: 'rgba(196, 53, 107, 0.9)', color: 'white' }}
            >
              <VideoIcon className="h-4 w-4" />
              <span className="text-sm font-medium">{viewerCount} watching</span>
            </div>
          </div>
          <div className="mt-4 flex justify-between items-center">
            <p className="text-sm font-medium" style={{ color: '#3D7B7B' }}>
              Donut Connection
            </p>
            <div
              className="px-2 py-1 rounded-md"
              style={{ backgroundColor: 'rgba(61, 123, 123, 0.9)', color: 'white' }}
            >
              <span className="text-sm font-medium">{currentTime.toLocaleTimeString()}</span>
            </div>
          </div>
          <div className="mt-6">
            <h3 className="text-lg font-semibold mb-2" style={{ color: '#C4356B' }}>
              Live Chat
            </h3>
            <ScrollArea
              className="h-[200px] rounded-md p-4"
              style={{ borderColor: '#3D7B7B', borderWidth: '2px' }}
            >
              {messages.map((msg, index) => (
                <div key={index} className="mb-2">
                  <span className="font-semibold" style={{ color: '#C4356B' }}>
                    {msg.user}:{' '}
                  </span>
                  <span style={{ color: '#3D7B7B' }}>{msg.message}</span>
                </div>
              ))}
              <div ref={chatEndRef} />
            </ScrollArea>
            <div className="flex mt-2">
              <Input
                type="text"
                placeholder="Type a message..."
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                className="flex-grow"
                style={{ borderColor: '#3D7B7B' }}
              />
              <Button
                onClick={handleSendMessage}
                className="ml-2"
                style={{ backgroundColor: '#C4356B', color: 'white' }}
              >
                <SendIcon className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
