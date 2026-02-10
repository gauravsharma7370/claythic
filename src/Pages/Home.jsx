function Home() {
    return (
        <div>
            <div className="slider">
                <h1 style={{ color: "#C1864F", textTransform: "uppercase" }}>
                    Welcome, Claythic Soap
                </h1>
            </div>
 <marquee style={{ color: 'red', fontSize: '1em',padding:'10px'}}>
    Bringing The Comfort of Home to Your Daily Routine.
    &nbsp; &nbsp;&nbsp; &nbsp;&nbsp; &nbsp;&nbsp; &nbsp;&nbsp; &nbsp; 
    &nbsp; &nbsp;&nbsp; &nbsp;&nbsp; &nbsp;&nbsp; &nbsp;&nbsp; &nbsp; 
    Bringing The Comfort of Home to Your Daily Routine.
    </marquee>

    <div className="circle-wrapper">
        <div className="singleproduct">
        <h1>Scrub</h1>
    </div>
    <div className="singleproduct">
        <h1>Face</h1>
    </div>
    <div className="singleproduct">
        <h1>Skin</h1>
    </div>
    <div className="singleproduct">
        <h1>Bath Soap</h1>
    </div>
    <div className="singleproduct">
        <h1>Body</h1>
    </div>
    </div>


            <div className="text-center-view">
                <p>Catogory</p>
            </div>

            <div className="product-wrapper">
                <div className="first-product">
                    <img src="src/assets/product.png" style={{width:"100%"}}/>
                    <div className="product-des">
                       <p>Product Description:</p>
                    <button>Order Now</button>
                    </div>
                   
                </div>
                <div className="second-product">
                    <img src="src/assets/product.png" style={{width:"100%"}}/>
                    <div className="product-des">
                       <p>Product Description:</p>
                    <button>Order Now</button>
                    </div>
                </div>
                <div className="third-product">
                    <img src="src/assets/product.png" style={{width:"100%"}}/>
                    <div className="product-des">
                       <p>Product Description:</p>
                    <button>Order Now</button>
                    </div>

                </div>
                <div className="four-product">
                    <img src="src/assets/product.png" style={{width:"100%"}}/>
                    <div className="product-des">
                       <p>Product Description:</p>
                    <button>Order Now</button>
                    </div>

                 </div>
            </div>

        </div>
    );
}

export default Home