const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  name: { type: String, required: [true, 'Student name is required'], trim: true },
  rollNo: { type: String, required: [true, 'Roll number is required'], trim: true },
});

const workshopSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, 'Workshop name is required'], trim: true },
    trainer: { type: String, required: [true, 'Trainer name is required'], trim: true },
    date: { type: Date, required: [true, 'Date is required'] },
    seats: { type: Number, required: [true, 'Seats are required'], min: [1, 'Seats must be at least 1'] },
    students: [studentSchema],
  },
  { timestamps: true, toJSON: { virtuals: true } }
);

workshopSchema.virtual('availableSeats').get(function () {
  return this.seats - this.students.length;
});

module.exports = mongoose.model('Workshop', workshopSchema);
