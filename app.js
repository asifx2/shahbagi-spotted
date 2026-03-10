const supabaseUrl = "https://tleyvuewpktrsovkpomb.supabase.co"
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRsZXl2dWV3cGt0cnNvdmtwb21iIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzMxNjQ1NTQsImV4cCI6MjA4ODc0MDU1NH0.V2K8rc99qZDSOFMLbSl0x2SSdUDPdvW6RuC9cwK_iE8"

const supabase = supabase.createClient(
supabaseUrl,
supabaseKey
)

var map = L.map('map').setView([23.8103, 90.4125],7)

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{
maxZoom:19
}).addTo(map)

async function loadLocations(){

const { data } = await supabase
.from('spots')
.select('*')

if(data){

data.forEach(loc=>{

L.marker([loc.lat,loc.lng])
.addTo(map)
.bindPopup(loc.name)

})

}

}

loadLocations()

async function addLocation(){

navigator.geolocation.getCurrentPosition(async pos=>{

let lat = pos.coords.latitude
let lng = pos.coords.longitude

let name = document.getElementById("name").value
let type = document.getElementById("type").value

await supabase
.from('spots')
.insert([{name:name,type:type,lat:lat,lng:lng}])

alert("লোকেশন যোগ হয়েছে")

location.reload()

})

}