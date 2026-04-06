import { useState } from "react"

const TagInput = ({tags, setTags}) => {
  // const [tags, setTags] = useState([])
  const [input, setInput] = useState("")

  const handleKeyDown = (e) => {
    if ( (e.key === "Enter") && input.trim()) {
      setTags([...tags, input.trim()])
      setInput("")
    }
  }

  const removeTag = (indexToRemove) => {
    setTags(tags.filter((_, index) => index !== indexToRemove))
  }

  return (
    <div className="tag-container">
      {tags.map((tag, index) => (
        <span key={index} className="tag">
          {tag}
          <button onClick={() => removeTag(index)}>×</button>
        </span>
      ))}
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Type an ingredient..."
      />
    </div>
  )
}

export default TagInput