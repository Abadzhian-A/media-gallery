function GalleryCard({ gallery }) {
    return (
        <div className="gallery-card">
            <div className="gallery-card-cover">
                🖼
            </div>
            <div className="gallery-card-info">
                <h3>{gallery.title}</h3>
                <p>{gallery.description}</p>
                <span className={`privacy-badge ${gallery.privacy}`}>
          {gallery.privacy === 'public' && '🌍 Публічна'}
                    {gallery.privacy === 'link' && '🔗 За посиланням'}
                    {gallery.privacy === 'private' && '🔒 Приватна'}
        </span>
            </div>
        </div>
    )
}

export default GalleryCard