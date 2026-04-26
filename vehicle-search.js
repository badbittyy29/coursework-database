import { supabase, resetDatabase } from './supabase-client.js'

document.getElementById('reset-btn').addEventListener('click', async () => {
  if (!confirm('Reset database to original state?')) return
  await resetDatabase()
})

document.getElementById('search-form').addEventListener('submit', async (e) => {
  e.preventDefault()

  const rego    = document.getElementById('rego').value.trim()
  const message = document.getElementById('message')
  const results = document.getElementById('results')

  results.innerHTML = ''
  message.textContent = ''

  if (!rego) {
    message.textContent = 'Error: please enter a registration number.'
    return
  }
  const { data: vehicles, error } = await supabase
    .from('Vehicles')
    .select('*')
    .ilike('VehicleID', rego)

  if (error) {
    message.textContent = 'Error: could not connect to database.'
    return
  }

  if (!vehicles || vehicles.length === 0) {
    message.textContent = 'No result found'
    return
  }

  message.textContent = 'Search successful'

  for (const vehicle of vehicles) {
    let ownerInfo = 'Owner: Unknown'

    if (vehicle.OwnerID) {
      const { data: people } = await supabase
        .from('People')
        .select('*')
        .eq('PersonID', vehicle.OwnerID)

      if (people && people.length > 0) {
        ownerInfo = `Owner: ${people[0].Name} (${people[0].LicenseNumber})`
      }
    }

    const div = document.createElement('div')
    div.innerHTML = `
      <strong>${vehicle.VehicleID}</strong><br>
      Make: ${vehicle.Make}<br>
      Model: ${vehicle.Model}<br>
      Colour: ${vehicle.Colour}<br>
      ${ownerInfo}
    `
    results.appendChild(div)
  }
})