import React, { useState, useEffect } from 'react'
import './Home.css'
import { useSearchParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { addPaste, updatePaste } from '../redux/pasteSlice'
import toast from 'react-hot-toast'

const Home = () => {
  const [input, setInput] = useState('')
  const [value, setValue] = useState('')
  const [searchParams, setSearchParams] = useSearchParams()
  const pasteID = searchParams.get('pasteID')
  const dispatch = useDispatch()
  const allpaste = useSelector((state) => state.paste.paste)

  useEffect(() => {
    if (pasteID && Array.isArray(allpaste)) {
      const existingPaste = allpaste.find((p) => (p._id || p.id) === pasteID)
      if (existingPaste) {
        setInput(existingPaste.title ?? '')
        setValue(existingPaste.content ?? '')
      }
    }
  }, [pasteID, allpaste])

  function PageCreated() {
    const trimmedTitle = input.trim()
    const trimmedContent = value.trim()

    if (!trimmedTitle && !trimmedContent) {
      toast.error('both complete this information')
      return
    }
    if (!trimmedTitle) {
      toast.error('Please enter a Title!')
      return
    }
    if (!trimmedContent) {
      toast.error('Please enter Content!')
      return
    }

    const existingPaste = pasteID
      ? allpaste?.find((p) => (p._id || p.id) === pasteID)
      : null

    const paste = {
      title: trimmedTitle,
      content: trimmedContent,
      _id: pasteID || Date.now().toString(36),
      createdAt: existingPaste?.createdAt || new Date().toISOString(),
    }

    if (pasteID) {
      dispatch(updatePaste(paste))
      toast.success('Paste updated successfully!')
    } else {
      dispatch(addPaste(paste))
      toast.success('Paste created successfully!')
    }

    setInput('')
    setValue('')
    setSearchParams({})
  }

  return (
    <div className="home">
      <br />
      <div className="input-container">
        <div className="boxes">
          <div id="box1"></div>
          <div id="box2"></div>
          <div id="box3"></div>
        </div>
        <div>
          <input
            className="input-field"
            type="text"
            placeholder="Enter your Title Here"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
        </div>

        <div>
          <button type="button" id="butt1" className="active" onClick={PageCreated}>
            {pasteID ? 'Update  page' : 'Create  Paste'}
          </button>
        </div>
      </div>
      <br />
      <div>
        <textarea
          className="text-area"
          placeholder="Enter your Content Here"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          rows={30}
        />
      </div>
    </div>
  )
}

export default Home
