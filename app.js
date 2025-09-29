function App() {
  const villas = [
    {
      id: 1,
      images: ["./Assets/bed.png"], 
      price: "From €280 / daily",
      location: "Italy · Mountains",
      name: "Villa Makarska",
      details: {
        guest:4,
        bedroom:8,
        lenght:"460m^2",
        bathroom:25,
    }
    },
    {
      id: 2,
      image: ["./Assets/Rectangle 1.png "],
      price: "From €110 / daily",
      location: "Greece · Seaside",
      name: "Villa Roxane",
      details:{
        guest:11,
        bedroom:6,
        lenght:"460m^2",
        bathroom:25,
    }
    },
    {
      id: 3,
      Assets: ["./Assets/bedroom.png"],
      price: "From €240 / daily",
      location: "Greece · Seaside",
      name: "Aphrodite",
      details: {
        guest:12,
        bedroom:6,
        lenght:"460m^2",
        bathroom:5,
    }
    },
  ];

  return (
    <div className="top-villas">
      <h2>Top Pick Villas</h2>
      <p className="subtitle">
        Curabitur efficitur ante vel mi bibendum, et maximus nisl ultricies.
        Morbi nec tempus dui, sit amet facilisis nisl.
      </p>

      <div className="villa-grid">
        {villas.map((villa) => (
          <div className="villa-card" key={villa.id}>
            <div className="villa-image">
              <img src={villa.image} alt={villa.name} />
              <span className="price">{villa.price}</span>
            </div>
            <div className="villa-info">
              <p className="location">{villa.location}</p>
              <h3>{villa.name}</h3>
              <div className="villa-details">
                {villa.details.map((detail, index) => (
                  <span key={index}>{detail}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
