import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { removePaste } from '../redux/pasteSlice'
import toast from 'react-hot-toast'
import { sharePaste } from '../utils/sharePaste'
import './Paste.css'

function formatCreatedAt(createdAt) {
  if (!createdAt) return ''

  const dateObj = new Date(createdAt)
  if (Number.isNaN(dateObj.getTime())) return ''

  const formattedDate = dateObj.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })

  const formattedTime = dateObj.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  })

  return `${formattedDate} • ${formattedTime}`
}

const Paste = () => {
  const pastes = useSelector((state) => state.paste.paste) || []
  const [searchTerm, setSearchTerm] = useState('')
  const dispatch = useDispatch()

  const filteredPastes = pastes.filter((paste) =>
    (paste.title || '').toLowerCase().includes(searchTerm.toLowerCase())
  )

  function handleDelete(pasteId) {
    if (!pasteId) {
      toast.error('Invalid paste ID')
      return
    }
    dispatch(removePaste(pasteId))
    toast.success('Paste deleted successfully')
  }

  async function handleShare(currentPaste) {
    const ok = await sharePaste(currentPaste)
    if (ok) {
      toast.success('Link copied / shared!')
    } else {
      toast.error('Share nahi ho saka')
    }
  }

  return (
    <div className="paste">
      <input
        className="search-field"
        type="search"
        placeholder="Search Pastes"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <div className="paste-list">
        {filteredPastes.length > 0 &&
          filteredPastes.map((paste) => {
            const id = paste._id || paste.id
            return (
              <div key={id}>
                <div>
                  <br />
                  <h1>{paste.title}</h1>
                  <div>
                    <p>{paste.content}</p>
                  </div>
                </div>

                <button type="button">
                  <a
                    href={`/paste/${id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View
                  </a>
                </button>

                <a
                  href={`/?pasteID=${id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <button type="button">Edit</button>
                </a>

                <button type="button" onClick={() => handleDelete(id)}>
                  Delete
                </button>

                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard.writeText(paste?.content || '')
                    toast.success('Copied to clipboard')
                  }}
                >
                  Copy
                </button>

                <button type="button" onClick={() => handleShare(paste)}>
                  Share
                </button>

                <div>
                  <span>{formatCreatedAt(paste?.createdAt)}</span>
                </div>
                <br />
                <br />
              </div>
            )
          })}
      </div>
    </div>
  )
}

export default Paste