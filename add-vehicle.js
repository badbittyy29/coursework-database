import { supabase, resetDatabase } from './supabase-client.js'

document.getElementById('reset-btn').addEventListener('click', async () => {
  if (!confirm('Reset database to original state?')) return
  await resetDatabase()
})

let selectedOwnerID = null
let checkOwnerPerformed = false

document.getElementById('owner').addEventListener('input', () => {
  const val = document.getElementById('owner').value.trim()
  document.getElementById('check-owner-btn').disabled = val === ''
})

document.getElementById('reset-btn').addEventListener('click', () => {
  alert('Please use the People Search page to reset the database.')
})

document.getElementById('check-owner-btn').addEventListener('click', async () => {
  const ownerQuery = document.getElementById('owner').value.trim()
  const ownerResults = document.getElementById('owner-results')
  const newOwnerBtn = document.getElementById('new-owner-btn')

  ownerResults.innerHTML = ''
  selectedOwnerID = null
  checkOwnerPerformed = true

  const { data, error } = await supabase
    .from('People')
    .select('*')
    .ilike('Name', `%${ownerQuery}%`)

  if (error || !data || data.length === 0) {
    newOwnerBtn.style.display = 'inline-block'
    return
  }

  data.forEach(person => {
    const div = document.createElement('div')
    div.innerHTML = `
      <strong>${person.Name}</strong><br>
      Address: ${person.Address}<br>
      DOB: ${person.DOB}<br>
      License: ${person.LicenseNumber}<br>
      Expiry: ${person.ExpiryDate}<br>
    `
    const selectBtn = document.createElement('button')
    selectBtn.textContent = 'Select owner'
    selectBtn.addEventListener('click', () => {
      selectedOwnerID = person.PersonID
      document.getElementById('message-vehicle').textContent = `Owner selected: ${person.Name}`
      document.getElementById('add-vehicle-btn').style.display = 'inline-block'
    })
    div.appendChild(selectBtn)
    ownerResults.appendChild(div)
  })

  newOwnerBtn.style.display = 'inline-block'
})

document.getElementById('new-owner-btn').addEventListener('click', () => {
  document.getElementById('new-owner-section').style.display = 'block'
})

document.getElementById('add-owner-btn').addEventListener('click', async () => {
  const name    = document.getElementById('name').value.trim()
  const address = document.getElementById('address').value.trim()
  const dob     = document.getElementById('dob').value.trim()
  const license = document.getElementById('license').value.trim()
  const expire  = document.getElementById('expire').value.trim()
  const msgOwner = document.getElementById('message-owner')

  if (!name || !address || !dob || !license || !expire) {
    msgOwner.textContent = 'Error: all fields are required.'
    return
  }

  const { data: existing } = await supabase
    .from('People')
    .select('*')
    .eq('Name', name)
    .eq('Address', address)
    .eq('DOB', dob)
    .eq('LicenseNumber', license)
    .eq('ExpiryDate', expire)

  if (existing && existing.length > 0) {
    msgOwner.textContent = 'Error: this owner already exists in the database.'
    return
  }

  const { data: inserted, error } = await supabase
    .from('People')
    .insert([{ Name: name, Address: address, DOB: dob, LicenseNumber: license, ExpiryDate: expire }])
    .select()

  if (error) {
    msgOwner.textContent = 'Error: could not add owner.'
    return
  }

  selectedOwnerID = inserted[0].PersonID
  msgOwner.textContent = 'Owner added successfully'
  document.getElementById('add-vehicle-btn').style.display = 'inline-block'
})

document.getElementById('add-vehicle-btn').addEventListener('click', async () => {
  const rego   = document.getElementById('rego').value.trim()
  const make   = document.getElementById('make').value.trim()
  const model  = document.getElementById('model').value.trim()
  const colour = document.getElementById('colour').value.trim()
  const msgVehicle = document.getElementById('message-vehicle')

  if (!rego || !make || !model || !colour) {
    msgVehicle.textContent = 'Error: all vehicle fields are required.'
    return
  }

  const { error } = await supabase
    .from('Vehicles')
    .insert([{ VehicleID: rego, Make: make, Model: model, Colour: colour, OwnerID: selectedOwnerID }])

  if (error) {
    msgVehicle.textContent = 'Error: could not add vehicle. Registration may already exist.'
    return
  }

  msgVehicle.textContent = 'Vehicle added successfully'
})