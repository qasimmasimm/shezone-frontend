
export default function About() {
  return (
    <main className="bg-white text-dark">
      <div className="container py-5" >
        <div className="mx-auto my-4" >
          <h1
            className="fw-medium text-uppercase mb-4"
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "2rem",
              letterSpacing: "0px",
            }}
          >
             She Zone Boutique
          </h1>
          <p className="text-secondary lh-lg var(--font-body)">
            She Zone Boutique is a ladies' fashion brand dedicated to
            bringing elegance, creativity, and style together. We specialize
            in beautifully designed women's clothing, featuring unique
            designs, attractive fabrics, and modern yet traditional styles.
          </p>
          <p className="text-secondary lh-lg var(--font-body)">
            Our passion is to create outfits that reflect every woman's
            personality and make her feel confident and special. From
            everyday wear to elegant occasion outfits, we focus on quality,
            creativity, and customer satisfaction.
          </p>
          <p className="text-secondary lh-lg mb-4 var(--font-body)">
            At She Zone Boutique, we believe every woman deserves a style
            of her own. Every outfit is an opportunity to express
            individuality, embrace elegance, and feel beautiful.
          </p>
        </div>
        <hr />
        <div className="about-map-container ">
          <h2 className="var(--font-heading)" style={{
            fontSize:"1.5rem"
          }}>Find Us</h2>
             <p className="text-secondary mb-4 var(--font-body)">
              Visit She Zone Boutique and explore our collections.
            </p>
            <iframe
              title="She Zone Boutique Location"
              className=""
              src="https://www.google.com/maps?q=She+Zone+Boutique+Lahore+Pakistan&output=embed"
              width="100%"
              height="350"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
          
      </div>
    </main>
  );
}
