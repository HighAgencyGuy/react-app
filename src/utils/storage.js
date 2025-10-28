export const SESSION_KEY = 'ticketapp_session'
export const USERS_KEY = 'ticketapp_users_v1'
export const TICKETS_KEY = 'ticketapp_tickets_v1'

// Get current logged-in user
export function getCurrentUser(){
  try {
    const raw = localStorage.getItem(SESSION_KEY)
    if(!raw) return null
    const session = JSON.parse(raw)
    return session.user
  } catch {
    return null
  }
}

export function isAuthenticated(){
  return Boolean(localStorage.getItem(SESSION_KEY))
}

// Register a new user
export function registerUser(email, password){
  let users = getAllUsers()
  const existingUser = users.find(u => u.email === email)
  if(existingUser){
    return { success: false, error: 'This email is already registered. Please login instead.' }
  }
  users = [...users, { email, password }]
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
  console.log('Registered user:', email, 'Total users:', users.length)
  return { success: true }
}

// Validate user credentials
export function validateUser(email, password){
  const users = getAllUsers()
  console.log('Validating:', { email, passwordLength: password?.length, totalUsers: users.length })
  console.log('All users:', users.map(u => ({ email: u.email, passLength: u.password?.length })))
  const user = users.find(u => u.email === email && u.password === password)
  console.log('Found user:', user)
  return user
}

export function getAllUsers(){
  try {
    const raw = localStorage.getItem(USERS_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export function loginSession(user){
  localStorage.setItem(SESSION_KEY, JSON.stringify({ user, token: 'fake-jwt-token', ts: Date.now() }))
}

export function logoutSession(){
  localStorage.removeItem(SESSION_KEY)
}

// Get tickets for current user
export function getTickets(){
  const user = getCurrentUser()
  if(!user) return []
  
  try {
    const raw = localStorage.getItem(TICKETS_KEY)
    const allTickets = raw ? JSON.parse(raw) : []
    // Filter tickets for current user
    return allTickets.filter(t => t.userEmail === user.email)
  } catch {
    return []
  }
}

// Save tickets (associates with current user)
export function saveTickets(list){
  const user = getCurrentUser()
  if(!user) return
  
  try {
    const raw = localStorage.getItem(TICKETS_KEY)
    const allTickets = raw ? JSON.parse(raw) : []
    
    // Remove old tickets for this user
    const otherTickets = allTickets.filter(t => t.userEmail !== user.email)
    
    // Add userEmail to each ticket
    const userTickets = list.map(t => ({ ...t, userEmail: user.email }))
    
    // Save all tickets
    localStorage.setItem(TICKETS_KEY, JSON.stringify([...otherTickets, ...userTickets]))
  } catch {
    return
  }
}
