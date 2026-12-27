const TagSelection = ({
  cards,
  filteredCards,
  selectedTags,
  setSelectedTags,
  handleStudy,
}) => {
  const handleTagClick = tag => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(previousTags =>
        previousTags.filter(currentTag => currentTag !== tag),
      )
    } else {
      setSelectedTags(previousTags => previousTags.concat(tag))
    }
  }

  const allTags = [...new Set(cards.map(card => card.tags).flat(1))]

  return (
    <div className="flex flex-col items-center gap-10 mt-16">
      <h1 className="text-2xl font-bold">Start practicing your flashcards!</h1>
      <p>Select tags to narrow down your practice session.</p>
      <div className="flex flex-wrap justify-center gap-2">
        {allTags.map(tag => (
          <button
            key={tag}
            className={`btn ${selectedTags.includes(tag) ? "btn-secondary" : "btn-outline"}`}
            onClick={() => handleTagClick(tag)}
          >
            {tag}
          </button>
        ))}
      </div>
      <p>{filteredCards.length} cards available</p>
      <button
        onClick={handleStudy}
        className="btn text-lg"
        disabled={filteredCards.length === 0}
      >
        Start your practice session
      </button>
    </div>
  )
}

export default TagSelection
