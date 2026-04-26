import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const SUPABASE_URL = 'https://zemcimgelffvpoxgvgip.supabase.co'     
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InplbWNpbWdlbGZmdnBveGd2Z2lwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzU5MTA1OTIsImV4cCI6MjA5MTQ4NjU5Mn0.7hR5tdovgv4iQHLqBXr3qMXNKtzplK6CqdCicTfAAjw'

export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY)

export async function resetDatabase() {
  try {
    
    await supabase.from('Vehicles').delete().neq('VehicleID', '')
    
    
    await supabase.from('People').delete().gt('PersonID', 0)

    
    const { error: peopleError } = await supabase.from('People').insert([
      { Name: 'Rachel Smith',   Address: 'Wollaton',   DOB: '1979-06-05', LicenseNumber: 'SG345PQ', ExpiryDate: '2020-05-05' },
      { Name: 'Lewis Thomson',  Address: 'Nottingham', DOB: '1949-01-15', LicenseNumber: 'RW765FR', ExpiryDate: '2018-03-25' },
      { Name: 'Oliver Reps',    Address: 'Nottingham', DOB: '1976-10-05', LicenseNumber: 'JR123DE', ExpiryDate: '2016-01-29' },
      { Name: 'Daphne Lai',     Address: 'Leicester',  DOB: '1980-08-13', LicenseNumber: 'DL890GB', ExpiryDate: '2017-06-24' },
      { Name: 'Rachel Johnson', Address: 'London',     DOB: '2000-01-01', LicenseNumber: 'JK239GB', ExpiryDate: '2023-08-12' },
    ])

    if (peopleError) {
      alert('Error resetting people: ' + peopleError.message)
      return
    }

    
    const { data: people } = await supabase
      .from('People')
      .select('PersonID, Name')
      .order('PersonID')

    
    const idMap = {}
    people.forEach(p => { idMap[p.Name] = p.PersonID })

    
    const { error: vehicleError } = await supabase.from('Vehicles').insert([
      { VehicleID: 'GHT56FN', Make: 'Fiat',   Model: 'Punto',  Colour: 'Blue',  OwnerID: idMap['Daphne Lai'] },
      { VehicleID: 'KWK24JI', Make: 'Tesla',  Model: '3',      Colour: 'White', OwnerID: null },
      { VehicleID: 'NG51PKO', Make: 'Ford',   Model: 'Fiesta', Colour: 'Grey',  OwnerID: idMap['Rachel Smith'] },
      { VehicleID: 'PQR6465', Make: 'Audi',   Model: 'A4',     Colour: 'Red',   OwnerID: idMap['Lewis Thomson'] },
      { VehicleID: 'SFD43FH', Make: 'Lancia', Model: 'Thema',  Colour: 'Blue',  OwnerID: idMap['Oliver Reps'] },
    ])

    if (vehicleError) {
      alert('Error resetting vehicles: ' + vehicleError.message)
      return
    }

    alert('Database reset successfully.')
  } catch (err) {
    alert('Reset failed: ' + err.message)
  }
}