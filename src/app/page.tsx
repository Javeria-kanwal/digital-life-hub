"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Calendar,
  Clock,
  Target,
  DollarSign,
  StickyNote,
  Cloud,
  QrCode,
  BarChart3,
  Plus,
  Check,
  Sun,
  CloudRain,
  Wind,
  Thermometer,
  X,
} from "lucide-react"

export default function DigitalLifeHub() {
  const [habits, setHabits] = useState([
    { id: 1, name: "Morning Exercise", completed: true, streak: 7 },
    { id: 2, name: "Read 30 minutes", completed: false, streak: 3 },
    { id: 3, name: "Drink 8 glasses water", completed: true, streak: 12 },
  ])

  const [expenses, setExpenses] = useState([
    { id: 1, description: "Groceries", amount: 85.5, category: "Food", date: "2024-01-15" },
    { id: 2, description: "Gas", amount: 45.0, category: "Transport", date: "2024-01-14" },
    { id: 3, description: "Coffee", amount: 12.5, category: "Food", date: "2024-01-14" },
  ])

  const [notes, setNotes] = useState([
    { id: 1, title: "Meeting Notes", content: "Discuss project timeline and deliverables", date: "2024-01-15" },
    { id: 2, title: "Ideas", content: "New app features to implement", date: "2024-01-14" },
  ])

  const [newHabit, setNewHabit] = useState("")
  const [newExpense, setNewExpense] = useState({ description: "", amount: "", category: "Food" })
  const [newNote, setNewNote] = useState({ title: "", content: "" })
  const [qrText, setQrText] = useState("")
  const [selectedColor, setSelectedColor] = useState("#ea580c")

  const [currentTime, setCurrentTime] = useState<{
    newYork: string
    london: string
    tokyo: string
    sydney: string
  } | null>(null)

  useEffect(() => {
    const updateTime = () => {
      setCurrentTime({
        newYork: new Date().toLocaleTimeString("en-US", { timeZone: "America/New_York", hour12: false }),
        london: new Date().toLocaleTimeString("en-GB", { timeZone: "Europe/London", hour12: false }),
        tokyo: new Date().toLocaleTimeString("ja-JP", { timeZone: "Asia/Tokyo", hour12: false }),
        sydney: new Date().toLocaleTimeString("en-AU", { timeZone: "Australia/Sydney", hour12: false }),
      })
    }

    updateTime()
    const interval = setInterval(updateTime, 1000)

    return () => clearInterval(interval)
  }, [])

  const addHabit = () => {
    if (newHabit.trim()) {
      setHabits([...habits, { id: Date.now(), name: newHabit, completed: false, streak: 0 }])
      setNewHabit("")
    }
  }

  const deleteHabit = (id: number) => {
    setHabits(habits.filter((habit) => habit.id !== id))
  }

  const toggleHabit = (id: number) => {
    setHabits(
      habits.map((habit) =>
        habit.id === id
          ? { ...habit, completed: !habit.completed, streak: habit.completed ? habit.streak : habit.streak + 1 }
          : habit,
      ),
    )
  }

  const addExpense = () => {
    if (newExpense.description && newExpense.amount) {
      setExpenses([
        ...expenses,
        {
          id: Date.now(),
          description: newExpense.description,
          amount: Number.parseFloat(newExpense.amount),
          category: newExpense.category,
          date: new Date().toISOString().split("T")[0],
        },
      ])
      setNewExpense({ description: "", amount: "", category: "Food" })
    }
  }

  const deleteExpense = (id: number) => {
    setExpenses(expenses.filter((expense) => expense.id !== id))
  }

  const addNote = () => {
    if (newNote.title && newNote.content) {
      setNotes([
        ...notes,
        {
          id: Date.now(),
          title: newNote.title,
          content: newNote.content,
          date: new Date().toISOString().split("T")[0],
        },
      ])
      setNewNote({ title: "", content: "" })
    }
  }

  const deleteNote = (id: number) => {
    setNotes(notes.filter((note) => note.id !== id))
  }

  const totalExpenses = expenses.reduce((sum, expense) => sum + expense.amount, 0)
  const completedHabits = habits.filter((habit) => habit.completed).length

  const colorPalettes = [
    [
      { color: "#ea580c", name: "Orange" },
      { color: "#f97316", name: "Orange Light" },
      { color: "#fb923c", name: "Orange Lighter" },
    ],
    [
      { color: "#3b82f6", name: "Blue" },
      { color: "#60a5fa", name: "Blue Light" },
      { color: "#93c5fd", name: "Blue Lighter" },
    ],
    [
      { color: "#10b981", name: "Green" },
      { color: "#34d399", name: "Green Light" },
      { color: "#6ee7b7", name: "Green Lighter" },
    ],
    [
      { color: "#8b5cf6", name: "Purple" },
      { color: "#a78bfa", name: "Purple Light" },
      { color: "#c4b5fd", name: "Purple Lighter" },
    ],
    [
      { color: "#ef4444", name: "Red" },
      { color: "#f87171", name: "Red Light" },
      { color: "#fca5a5", name: "Red Lighter" },
    ],
    [
      { color: "#f59e0b", name: "Amber" },
      { color: "#fbbf24", name: "Amber Light" },
      { color: "#fcd34d", name: "Amber Lighter" },
    ],
  ]

  return (
    <div
      className="min-h-screen bg-background p-4 md:p-6"
      style={
        {
          "--primary-color": selectedColor,
          "--primary-rgb":
            selectedColor
              .replace("#", "")
              .match(/.{2}/g)
              ?.map((hex) => Number.parseInt(hex, 16))
              .join(", ") || "234, 88, 12",
        } as React.CSSProperties
      }
    >
      <style jsx>{`
        .text-primary { color: var(--primary-color) !important; }
        .border-l-primary { border-left-color: var(--primary-color) !important; }
        .bg-primary { background-color: var(--primary-color) !important; }
        .hover\\:bg-primary:hover { background-color: var(--primary-color) !important; }
        .border-primary { border-color: var(--primary-color) !important; }
        .from-primary { --tw-gradient-from: var(--primary-color) !important; }
        
        /* Additional theming for buttons and interactive elements */
        .btn-primary { 
          background-color: var(--primary-color) !important; 
          border-color: var(--primary-color) !important;
        }
        .btn-primary:hover { 
          background-color: rgba(var(--primary-rgb), 0.9) !important; 
        }
        
        /* Progress bars */
        [data-state="complete"] > div {
          background-color: var(--primary-color) !important;
        }
        
        /* Icons theming */
        .icon-primary { color: var(--primary-color) !important; }
        
        /* Tabs theming */
        [data-state="active"] {
          background-color: var(--primary-color) !important;
          color: white !important;
        }
        
        /* Badge theming */
        .badge-primary {
          background-color: var(--primary-color) !important;
          color: white !important;
        }
        
        /* Border accents */
        .border-accent-primary {
          border-color: var(--primary-color) !important;
        }
      `}</style>

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-balance mb-2 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Digital Life Hub
          </h1>
          <p className="text-muted-foreground text-lg">Your all-in-one productivity and utility platform</p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card className="border-l-4 border-l-primary">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Habits Today</p>
                  <p className="text-2xl font-bold text-primary">
                    {completedHabits}/{habits.length}
                  </p>
                </div>
                <Target className="h-8 w-8 icon-primary" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-accent-primary">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">This Month</p>
                  <p className="text-2xl font-bold text-primary">${totalExpenses.toFixed(2)}</p>
                </div>
                <DollarSign className="h-8 w-8 icon-primary" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-accent-primary">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Notes</p>
                  <p className="text-2xl font-bold text-primary">{notes.length}</p>
                </div>
                <StickyNote className="h-8 w-8 icon-primary" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-accent-primary">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Today</p>
                  <p className="text-2xl font-bold text-primary">{new Date().toLocaleDateString()}</p>
                </div>
                <Calendar className="h-8 w-8 icon-primary" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column */}
          <div className="space-y-6">
            {/* Habit Tracker */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5 icon-primary" />
                  Habit Tracker
                </CardTitle>
                <CardDescription>Track your daily habits and build streaks</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-2">
                  <Input
                    placeholder="Add new habit..."
                    value={newHabit}
                    onChange={(e) => setNewHabit(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && addHabit()}
                    className="border-accent-primary focus:border-primary"
                  />
                  <Button onClick={addHabit} size="sm" className="btn-primary">
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
                <div className="space-y-2">
                  {habits.map((habit) => (
                    <div
                      key={habit.id}
                      className="flex items-center justify-between p-3 rounded-lg border border-accent-primary"
                    >
                      <div className="flex items-center gap-3">
                        <Button
                          variant={habit.completed ? "default" : "outline"}
                          size="sm"
                          onClick={() => toggleHabit(habit.id)}
                          className={habit.completed ? "btn-primary" : "border-accent-primary hover:border-primary"}
                        >
                          <Check className="h-4 w-4" />
                        </Button>
                        <div>
                          <p className={`font-medium ${habit.completed ? "line-through text-muted-foreground" : ""}`}>
                            {habit.name}
                          </p>
                          <p className="text-sm text-primary font-semibold">{habit.streak} day streak</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge
                          variant={habit.completed ? "default" : "secondary"}
                          className={habit.completed ? "badge-primary" : ""}
                        >
                          {habit.completed ? "Done" : "Pending"}
                        </Badge>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => deleteHabit(habit.id)}
                          className="h-8 w-8 p-0 text-destructive hover:text-destructive"
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Weather Widget */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Cloud className="h-5 w-5 icon-primary" />
                  Weather
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center space-y-4">
                  <div className="flex items-center justify-center gap-4">
                    <Sun className="h-12 w-12 text-yellow-500" />
                    <div>
                      <p className="text-3xl font-bold text-primary">24°C</p>
                      <p className="text-muted-foreground">Sunny</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div className="flex flex-col items-center gap-1">
                      <Wind className="h-4 w-4 icon-primary" />
                      <p className="text-sm">15 km/h</p>
                    </div>
                    <div className="flex flex-col items-center gap-1">
                      <Thermometer className="h-4 w-4 icon-primary" />
                      <p className="text-sm">65%</p>
                    </div>
                    <div className="flex flex-col items-center gap-1">
                      <CloudRain className="h-4 w-4 icon-primary" />
                      <p className="text-sm">10%</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Middle Column */}
          <div className="space-y-6">
            {/* Expense Tracker */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="h-5 w-5 icon-primary" />
                  Expense Tracker
                </CardTitle>
                <CardDescription>Monitor your spending habits</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-2">
                  <Input
                    placeholder="Description"
                    value={newExpense.description}
                    onChange={(e) => setNewExpense({ ...newExpense, description: e.target.value })}
                    className="border-accent-primary focus:border-primary"
                  />
                  <Input
                    placeholder="Amount"
                    type="number"
                    value={newExpense.amount}
                    onChange={(e) => setNewExpense({ ...newExpense, amount: e.target.value })}
                    className="border-accent-primary focus:border-primary"
                  />
                </div>
                <div className="flex gap-2">
                  <select
                    className="flex-1 px-3 py-2 border border-accent-primary rounded-md bg-background focus:border-primary"
                    value={newExpense.category}
                    onChange={(e) => setNewExpense({ ...newExpense, category: e.target.value })}
                  >
                    <option value="Food">Food</option>
                    <option value="Transport">Transport</option>
                    <option value="Entertainment">Entertainment</option>
                    <option value="Utilities">Utilities</option>
                  </select>
                  <Button onClick={addExpense} size="sm" className="btn-primary">
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {expenses.map((expense) => (
                    <div
                      key={expense.id}
                      className="flex items-center justify-between p-3 rounded-lg border border-accent-primary"
                    >
                      <div>
                        <p className="font-medium">{expense.description}</p>
                        <p className="text-sm text-muted-foreground">
                          {expense.category} • {expense.date}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <p className="font-bold text-primary">${expense.amount.toFixed(2)}</p>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => deleteExpense(expense.id)}
                          className="h-8 w-8 p-0 text-destructive hover:text-destructive"
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Notes */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <StickyNote className="h-5 w-5 icon-primary" />
                  Quick Notes
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Input
                    placeholder="Note title..."
                    value={newNote.title}
                    onChange={(e) => setNewNote({ ...newNote, title: e.target.value })}
                    className="border-accent-primary focus:border-primary"
                  />
                  <Textarea
                    placeholder="Write your note..."
                    value={newNote.content}
                    onChange={(e) => setNewNote({ ...newNote, content: e.target.value })}
                    rows={3}
                    className="border-accent-primary focus:border-primary"
                  />
                  <Button onClick={addNote} size="sm" className="w-full btn-primary">
                    Add Note
                  </Button>
                </div>
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {notes.map((note) => (
                    <div key={note.id} className="p-3 rounded-lg border border-accent-primary relative group">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => deleteNote(note.id)}
                        className="absolute top-2 right-2 h-6 w-6 p-0 opacity-0 group-hover:opacity-100 transition-opacity text-destructive hover:text-destructive"
                      >
                        <X className="h-3 w-3" />
                      </Button>
                      <h4 className="font-medium pr-8 text-primary">{note.title}</h4>
                      <p className="text-sm text-muted-foreground mt-1">{note.content}</p>
                      <p className="text-xs text-muted-foreground mt-2">{note.date}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Utilities */}
            <Card>
              <CardHeader>
                <CardTitle>Utilities</CardTitle>
                <CardDescription>Handy tools for daily use</CardDescription>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="qr" className="w-full">
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="qr">QR Code</TabsTrigger>
                    <TabsTrigger value="colors">Colors</TabsTrigger>
                  </TabsList>

                  <TabsContent value="qr" className="space-y-4">
                    <div className="space-y-2">
                      <Input
                        placeholder="Enter text for QR code..."
                        value={qrText}
                        onChange={(e) => setQrText(e.target.value)}
                        className="border-accent-primary focus:border-primary"
                      />
                      <div className="flex items-center justify-center p-8 border-2 border-dashed border-accent-primary rounded-lg">
                        {qrText ? (
                          <div className="text-center">
                            <QrCode className="h-16 w-16 mx-auto mb-2 icon-primary" />
                            <p className="text-sm text-muted-foreground">QR Code for: {qrText}</p>
                          </div>
                        ) : (
                          <div className="text-center text-muted-foreground">
                            <QrCode className="h-12 w-12 mx-auto mb-2" />
                            <p className="text-sm">Enter text to generate QR code</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="colors" className="space-y-4">
                    <div className="space-y-4">
                      <div className="flex items-center gap-2">
                        <div
                          className="w-8 h-8 rounded border-2 border-primary"
                          style={{ backgroundColor: selectedColor }}
                        />
                        <Input
                          value={selectedColor}
                          onChange={(e) => setSelectedColor(e.target.value)}
                          placeholder="#000000"
                          className="border-accent-primary focus:border-primary"
                        />
                      </div>
                      <p className="text-sm text-muted-foreground">Click any color below to apply theme:</p>
                      <div className="space-y-2">
                        {colorPalettes.map((palette, index) => (
                          <div key={index} className="flex gap-1">
                            {palette.map((colorObj, colorIndex) => (
                              <button
                                key={colorIndex}
                                className={`w-8 h-8 rounded border-2 transition-all hover:scale-110 ${
                                  selectedColor === colorObj.color
                                    ? "border-foreground ring-2 ring-offset-2 ring-foreground"
                                    : "border-transparent hover:border-foreground"
                                }`}
                                style={{ backgroundColor: colorObj.color }}
                                onClick={() => setSelectedColor(colorObj.color)}
                                title={colorObj.name}
                              />
                            ))}
                          </div>
                        ))}
                      </div>
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>

            {/* Analytics */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5 icon-primary" />
                  Analytics
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>Habit Completion</span>
                    <span className="text-primary font-semibold">
                      {Math.round((completedHabits / habits.length) * 100)}%
                    </span>
                  </div>
                  <Progress value={(completedHabits / habits.length) * 100} className="h-2" />
                </div>

                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>Monthly Budget</span>
                    <span className="text-primary font-semibold">{Math.round((totalExpenses / 1000) * 100)}%</span>
                  </div>
                  <Progress value={(totalExpenses / 1000) * 100} className="h-2" />
                </div>

                <div className="grid grid-cols-2 gap-4 pt-4">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-primary">{habits.reduce((sum, h) => sum + h.streak, 0)}</p>
                    <p className="text-sm text-muted-foreground">Total Streaks</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-primary">{notes.length}</p>
                    <p className="text-sm text-muted-foreground">Notes Created</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Time Zones */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5 icon-primary" />
                  World Clock
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="font-medium">New York</span>
                  <span className="text-primary font-mono">{currentTime?.newYork || "--:--:--"}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-medium">London</span>
                  <span className="text-primary font-mono">{currentTime?.london || "--:--:--"}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-medium">Tokyo</span>
                  <span className="text-primary font-mono">{currentTime?.tokyo || "--:--:--"}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-medium">Sydney</span>
                  <span className="text-primary font-mono">{currentTime?.sydney || "--:--:--"}</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
