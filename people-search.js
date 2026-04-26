import { supabase, resetDatabase } from './supabase-client.js'

document.getElementById('reset-btn').addEventListener('click', async () => {
  if (!confirm('Reset database to original state?')) return
  await resetDatabase()
})

document.getElementById('search-form').addEventListener('submit', async (e) => {
  e.preventDefault()

  const name    = document.getElementById('name').value.trim()
  const license = document.getElementById('license').value.trim()
  const message = document.getElementById('message')
  const results = document.getElementById('results')

  results.innerHTML = ''
  message.textContent = ''

  if (!name && !license) {
    message.textContent = 'Error: please enter a name or licence number.'
    return
  }
  if (name && license) {
    message.textContent = 'Error: please use only one search field at a time.'
    return
  }

  let query = supabase.from('People').select('*')
  if (name) {
    query = query.ilike('Name', `%${name}%`)
  } else {
    query = query.ilike('LicenseNumber', `%${license}%`)
  }

  const { data, error } = await query

  if (error) {
    message.textContent = 'Error: could not connect to database.'
    return
  }

  if (!data || data.length === 0) {
    message.textContent = 'No result found'
    return
  }

  message.textContent = 'Search successful'
  data.forEach(person => {
    const div = document.createElement('div')
    div.innerHTML = `
      personid: ${person.PersonID}<br>
      name: ${person.Name}<br>
      address: ${person.Address}<br>
      dob: ${person.DOB}<br>
      licensenumber: ${person.LicenseNumber}<br>
      expirydate: ${person.ExpiryDate}
    `
    results.appendChild(div)
  })
})