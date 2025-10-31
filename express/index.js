// type this in terminal to access mongo shell
// mongo    

// Step 1: Create or switch to a database
use schoolDB

// Step 2: Create a collection (optional — MongoDB auto-creates it if missing)
db.createCollection("students")

// Step 3: Insert one document
db.students.insertOne({
  name: "John Doe",
  age: 21,
  major: "Computer Science",
  Email: "john@gmail.com",
  grade: "A"
})

// Step 4: Insert multiple documents
db.students.insertMany([
  {
    name: "Alice Smith",
    age: 20,
    major: "Information Technology",
    Email: "alice@gmail.com",
    grade: "B"
  },
  {
    name: "Robert Brown",
    age: 22,
    major: "Mechanical Engineering",
    Email: "robert@gmail.com",
    grade: "A"
  },
  {
    name: "Sophia Johnson",
    age: 19,
    major: "Electronics",
    Email: "sophia@gmail.com",
    grade: "A+"
  },
  {
    name: "David Miller",
    age: 23,
    major: "Civil Engineering",
    Email: "david@gmail.com",
    grade: "C"
  }
])

// Step 5: Display all documents in a readable format
db.students.find().pretty()

// Step 6: Count total records
db.students.countDocuments()


db.students.find({ major: "Computer Science" }).pretty()

//and operator
db.students.find({ age: { $gt: 20 }, grade: "A" }).pretty()
//or operator
db.students.find({ $or: [{ major: "Information Technology" }, { grade: "A+" }] }).pretty()
//projection (only specific field ) (1=include,0=exclude)
db.students.find({}, { name: 1, major: 1, _id: 0 }).pretty()
//sorting(1=ascending,-1=descending)
db.students.find().sort({ age: 1 }).pretty()
//limit
db.students.find().limit(3).pretty()
//skip
db.students.find().skip(2).pretty()
//update one document
db.students.updateOne(
  { name: "John Doe" },//checks by name and then set new values
  { $set: { age: 22, grade: "A+" } }
)
//to check updated document
db.students.find({ name: "John Doe" }).pretty()
//update multiple documents
db.students.updateMany(
  { grade: "A+" }, //condition
  { $set: { grade: "A++" } } //new value
)
//to check updated documents
db.students.find({ grade: "A++" }).pretty()
//delete one document
db.students.deleteOne({ name: "David Miller" })
//to check remaining documents
db.students.find().pretty()