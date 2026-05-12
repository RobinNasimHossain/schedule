import { useState } from 'react'
import './App.css'

const defaultData = {
  id: '',
  company: '',
  address: '',
  lock: '',
  date: '',
  projectType: '',

  protectionFloorPad: false,
  protectionPlywood: false,
  protectionPvcDoor: false,
  protectionNotes: '',

  hackingKitchenCabinet: false,
  hackingToiletWallFloor: '',
  hackingFalseCeiling: '',
  hackingNotes: '',

  livingTallCabinet: '',
  livingTvConsole: '',
  livingTvFeature: '',
  livingBlinds: false,
  livingLbox: false,
  livingNotes: '',

  kitchenGlassDoor: false,
  kitchenNotes: '',

  maidRoomHalfHeight: '',
  maidRoomShelving: false,
  maidRoomNotes: '',

  balconyTilesLength: '',
  balconyTilesWidth: '',
  balconyTilesTotal: '',
  balconyHalfHeightWall: '',
  balconyNotes: '',

  windowWindow: false,
  windowGrill: false,
  windowHangerThrow: false,
  windowNotes: '',

  walkwayCabinet: '',
  walkwayNotes: '',

  room1Window: '',
  room1WallCabinet: '',
  room1Wardrobe: '',
  room1Blinds: false,
  room1Partition: '',
  room1Glass: '',
  room1Lbox: false,
  room1Door: false,
  room1Notes: '',

  room2Lbox: false,
  room2Vanity: '',
  room2Wardrobe: '',
  room2Door: false,
  room2Notes: '',

  masterDoor: false,
  masterLbox: false,
  masterWardrobe: '',
  masterBalconyLength: '',
  masterBalconyWidth: '',
  masterBalconyTotal: '',
  masterToiletGlassDoor: false,
  masterNotes: '',

  miscToiletDoor: '',
  miscNotes: '',

  matProtectionPad: '',
  matPainterTape: '',
  matPlywood: '',
  matPvc: '',
  matNotes: '',
}

function App() {
  const [form, setForm] = useState(defaultData)
  const [saved, setSaved] = useState(false)

  const update = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }))
    setSaved(false)
  }

  const input = (field, placeholder, type = 'text') => (
    <input
      type={type}
      placeholder={placeholder}
      value={form[field]}
      onChange={e => update(field, e.target.value)}
    />
  )

  const checkbox = (field, label) => (
    <label className="checkbox-label">
      <input
        type="checkbox"
        checked={form[field]}
        onChange={e => update(field, e.target.checked)}
      />
      <span>{label}</span>
    </label>
  )

  const textarea = (field, placeholder) => (
    <textarea
      placeholder={placeholder}
      value={form[field]}
      onChange={e => update(field, e.target.value)}
      rows={2}
    />
  )

  const handleSave = () => {
    const schedules = JSON.parse(localStorage.getItem('renovation-schedules') || '[]')
    const entry = { ...form, savedAt: new Date().toISOString() }
    schedules.push(entry)
    localStorage.setItem('renovation-schedules', JSON.stringify(schedules))
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  const handleClear = () => {
    if (window.confirm('Clear all fields?')) {
      setForm(defaultData)
    }
  }

  const handlePrint = () => {
    window.print()
  }

  const calcBalconyTotal = () => {
    const l = parseFloat(form.balconyTilesLength) || 0
    const w = parseFloat(form.balconyTilesWidth) || 0
    if (l && w) update('balconyTilesTotal', String(l * w))
  }

  const calcMasterBalconyTotal = () => {
    const l = parseFloat(form.masterBalconyLength) || 0
    const w = parseFloat(form.masterBalconyWidth) || 0
    if (l && w) update('masterBalconyTotal', String(l * w))
  }

  return (
    <div className="schedule-app">
      <header className="app-header">
        <h1>Renovation Daily Work Schedule</h1>
        <div className="header-actions no-print">
          <button className="btn btn-save" onClick={handleSave}>
            {saved ? 'Saved!' : 'Save Schedule'}
          </button>
          <button className="btn btn-print" onClick={handlePrint}>Print</button>
          <button className="btn btn-clear" onClick={handleClear}>Clear All</button>
        </div>
      </header>

      <section className="form-section project-info">
        <h2>Project Information</h2>
        <div className="form-grid cols-2">
          <div className="form-group">
            <label>ID / Name</label>
            {input('id', 'e.g. Ming Gang')}
          </div>
          <div className="form-group">
            <label>Company</label>
            {input('company', 'e.g. FAN CHEN STUDIOS PTE LTD')}
          </div>
          <div className="form-group full-width">
            <label>Address</label>
            {input('address', 'e.g. 586 YIO CHU KANG ROAD 06-04')}
          </div>
          <div className="form-group">
            <label>Lock Code</label>
            {input('lock', 'e.g. 7288')}
          </div>
          <div className="form-group">
            <label>Date</label>
            {input('date', '', 'date')}
          </div>
          <div className="form-group full-width">
            <label>Project Type</label>
            {input('projectType', 'e.g. Protection 3BR Condo')}
          </div>
        </div>
      </section>

      <section className="form-section protection">
        <h2>Protection</h2>
        <div className="form-grid cols-1">
          {checkbox('protectionFloorPad', 'Floor protection pad + plywood on walking area')}
          {checkbox('protectionPlywood', 'Plywood on walking area')}
          {checkbox('protectionPvcDoor', 'PVC main door + frame')}
          <div className="form-group full-width">
            <label>Notes</label>
            {textarea('protectionNotes', 'Additional protection notes...')}
          </div>
        </div>
      </section>

      <section className="form-section hacking">
        <h2>Hacking / Removal</h2>
        <div className="form-grid cols-1">
          {checkbox('hackingKitchenCabinet', 'Kitchen cabinet only')}
          <div className="form-group">
            <label>Toilet Wall &amp; Floor</label>
            {input('hackingToiletWallFloor', 'e.g. 2 toilet wall and floor')}
          </div>
          <div className="form-group">
            <label>False Ceiling</label>
            {input('hackingFalseCeiling', 'e.g. keep if can')}
          </div>
          <div className="form-group full-width">
            <label>Notes</label>
            {textarea('hackingNotes', 'Additional hacking/removal notes...')}
          </div>
        </div>
      </section>

      <section className="form-section living">
        <h2>Living Room</h2>
        <div className="form-grid cols-2">
          <div className="form-group">
            <label>Tall Cabinet (ft)</label>
            {input('livingTallCabinet', 'e.g. 9')}
          </div>
          <div className="form-group">
            <label>TV Console (ft)</label>
            {input('livingTvConsole', 'e.g. 10')}
          </div>
          <div className="form-group">
            <label>TV Feature (ft)</label>
            {input('livingTvFeature', 'e.g. 10')}
          </div>
          <div className="form-group checkbox-group">
            {checkbox('livingBlinds', 'Blinds')}
            {checkbox('livingLbox', 'L-Box')}
          </div>
          <div className="form-group full-width">
            <label>Notes</label>
            {textarea('livingNotes', 'Additional living room notes...')}
          </div>
        </div>
      </section>

      <section className="form-section kitchen">
        <h2>Kitchen</h2>
        <div className="form-grid cols-1">
          {checkbox('kitchenGlassDoor', 'Glass Door')}
          <div className="form-group full-width">
            <label>Notes</label>
            {textarea('kitchenNotes', 'Additional kitchen notes...')}
          </div>
        </div>
      </section>

      <section className="form-section maid-room">
        <h2>Maid Room</h2>
        <div className="form-grid cols-2">
          <div className="form-group">
            <label>Half Height (ft)</label>
            {input('maidRoomHalfHeight', 'e.g. 5')}
          </div>
          <div className="form-group checkbox-group">
            {checkbox('maidRoomShelving', 'Shelving')}
          </div>
          <div className="form-group full-width">
            <label>Notes</label>
            {textarea('maidRoomNotes', 'Additional maid room notes...')}
          </div>
        </div>
      </section>

      <section className="form-section balcony">
        <h2>Balcony</h2>
        <div className="form-grid cols-3">
          <div className="form-group">
            <label>Tiles + Screed Length (ft)</label>
            {input('balconyTilesLength', 'e.g. 6')}
          </div>
          <div className="form-group">
            <label>Tiles + Screed Width (ft)</label>
            {input('balconyTilesWidth', 'e.g. 4')}
          </div>
          <div className="form-group">
            <label>Total (sqft)</label>
            <div className="calc-group">
              <input
                type="text"
                placeholder="auto"
                value={form.balconyTilesTotal}
                onChange={e => update('balconyTilesTotal', e.target.value)}
              />
              <button className="btn btn-calc" onClick={calcBalconyTotal}>Calc</button>
            </div>
          </div>
          <div className="form-group">
            <label>Half Height Wall (ft)</label>
            {input('balconyHalfHeightWall', 'e.g. 6')}
          </div>
          <div className="form-group full-width">
            <label>Notes</label>
            {textarea('balconyNotes', 'Additional balcony notes...')}
          </div>
        </div>
      </section>

      <section className="form-section window-section">
        <h2>Window</h2>
        <div className="form-grid cols-1">
          {checkbox('windowWindow', 'Window')}
          {checkbox('windowGrill', 'Window Grill')}
          {checkbox('windowHangerThrow', 'Hanger Throw')}
          <div className="form-group full-width">
            <label>Notes</label>
            {textarea('windowNotes', 'Additional window notes...')}
          </div>
        </div>
      </section>

      <section className="form-section walkway">
        <h2>Walkway</h2>
        <div className="form-grid cols-1">
          <div className="form-group">
            <label>Full Height Cabinet (ft)</label>
            {input('walkwayCabinet', 'e.g. 7')}
          </div>
          <div className="form-group full-width">
            <label>Notes</label>
            {textarea('walkwayNotes', 'Additional walkway notes...')}
          </div>
        </div>
      </section>

      <section className="form-section room1">
        <h2>Room 1</h2>
        <div className="form-grid cols-2">
          <div className="form-group">
            <label>Window &amp; Frame (ft)</label>
            {input('room1Window', 'e.g. 7')}
          </div>
          <div className="form-group">
            <label>Wall Hang Cabinet (ft)</label>
            {input('room1WallCabinet', 'e.g. 7')}
          </div>
          <div className="form-group">
            <label>Wardrobe (ft)</label>
            {input('room1Wardrobe', 'e.g. 7')}
          </div>
          <div className="form-group">
            <label>Partition (ft)</label>
            {input('room1Partition', 'e.g. 4')}
          </div>
          <div className="form-group">
            <label>Glass (ft)</label>
            {input('room1Glass', 'e.g. 5')}
          </div>
          <div className="form-group checkbox-group">
            {checkbox('room1Blinds', 'Blinds')}
            {checkbox('room1Lbox', 'L-Box')}
            {checkbox('room1Door', 'Door and Frame')}
          </div>
          <div className="form-group full-width">
            <label>Notes</label>
            {textarea('room1Notes', 'Additional Room 1 notes...')}
          </div>
        </div>
      </section>

      <section className="form-section room2">
        <h2>Room 2</h2>
        <div className="form-grid cols-2">
          <div className="form-group">
            <label>Vanity (ft)</label>
            {input('room2Vanity', 'e.g. 1')}
          </div>
          <div className="form-group">
            <label>Wardrobe (ft)</label>
            {input('room2Wardrobe', 'e.g. 6')}
          </div>
          <div className="form-group checkbox-group">
            {checkbox('room2Lbox', 'L-Box')}
            {checkbox('room2Door', 'Door and Frame')}
          </div>
          <div className="form-group full-width">
            <label>Notes</label>
            {textarea('room2Notes', 'Additional Room 2 notes...')}
          </div>
        </div>
      </section>

      <section className="form-section master">
        <h2>Master Bedroom</h2>
        <div className="form-grid cols-2">
          <div className="form-group">
            <label>Wardrobe (ft)</label>
            {input('masterWardrobe', 'e.g. 8')}
          </div>
          <div className="form-group checkbox-group">
            {checkbox('masterDoor', 'Door and Frame')}
            {checkbox('masterLbox', 'L-Box')}
            {checkbox('masterToiletGlassDoor', 'Toilet Glass Door')}
          </div>
        </div>
        <h3>Balcony Decking</h3>
        <div className="form-grid cols-3">
          <div className="form-group">
            <label>Length (ft)</label>
            {input('masterBalconyLength', 'e.g. 10')}
          </div>
          <div className="form-group">
            <label>Width (ft)</label>
            {input('masterBalconyWidth', 'e.g. 6')}
          </div>
          <div className="form-group">
            <label>Total (sqft)</label>
            <div className="calc-group">
              <input
                type="text"
                placeholder="auto"
                value={form.masterBalconyTotal}
                onChange={e => update('masterBalconyTotal', e.target.value)}
              />
              <button className="btn btn-calc" onClick={calcMasterBalconyTotal}>Calc</button>
            </div>
          </div>
        </div>
        <div className="form-grid cols-1">
          <div className="form-group full-width">
            <label>Notes</label>
            {textarea('masterNotes', 'Additional master bedroom notes...')}
          </div>
        </div>
      </section>

      <section className="form-section misc">
        <h2>Misc</h2>
        <div className="form-grid cols-1">
          <div className="form-group">
            <label>Toilet Door &amp; Frame</label>
            {input('miscToiletDoor', 'e.g. 1 toilet door and frame')}
          </div>
          <div className="form-group full-width">
            <label>Notes</label>
            {textarea('miscNotes', 'Additional misc notes...')}
          </div>
        </div>
      </section>

      <section className="form-section materials">
        <h2>Materials Required</h2>
        <div className="form-grid cols-2">
          <div className="form-group">
            <label>Protection Pad (qty)</label>
            {input('matProtectionPad', 'e.g. 3')}
          </div>
          <div className="form-group">
            <label>Painter Tape (qty)</label>
            {input('matPainterTape', 'e.g. 10')}
          </div>
          <div className="form-group">
            <label>Plywood (qty)</label>
            {input('matPlywood', 'e.g. 12')}
          </div>
          <div className="form-group">
            <label>PVC (qty)</label>
            {input('matPvc', 'e.g. 2')}
          </div>
          <div className="form-group full-width">
            <label>Notes</label>
            {textarea('matNotes', 'Additional materials notes...')}
          </div>
        </div>
      </section>

      <footer className="app-footer no-print">
        <button className="btn btn-save btn-lg" onClick={handleSave}>
          {saved ? 'Saved!' : 'Save Schedule'}
        </button>
        <button className="btn btn-print btn-lg" onClick={handlePrint}>Print Schedule</button>
      </footer>
    </div>
  )
}

export default App
