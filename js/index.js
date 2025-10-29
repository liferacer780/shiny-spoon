// json middleware
app.use(express.json());

app.get('/', (req, res) => {
    res.json(
        success: true,
        statuscode: 200,
        message:"welcome to the backend"
        data:{
            name:"Joshua",
            age: 20,
            email:"ajaogloryabiola8@gmail.com"
            education:{
                degree:"BSc",
                branch:"Computer Science",
                year: 2024
            }
          }
    });
   
    });
    app.post('pushdata', (req, res) => {
        res.json({
            success: true,
            statuscode: 200,
            message: "data pushed successfully",
            data: req.body
        });
    
    });


    // start server
    app.listen(PORT, () => {
        console.log(`server started on port ${PORT}`);

    })

    
    