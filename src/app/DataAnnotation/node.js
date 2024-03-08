let http = require('http');
let fs = require('fs');

http.createServer((req, res) => {
  let dataArray= [];
  let numberArray = [];
  let finalNumberArray = [];
  let decodedArray = [];
  let lineCount = 0;

  // takes in the file form the local file system and reads it into the data array
  let data = fs.readFileSync('../../assets/coding_qual_input.txt', 'utf-8');

  // takes the data and splits based on the carriage return
  data.split(/\r?\n/).forEach(line =>  {
    line = line.trim(); // trims off \r\n

    // removes the last line in the file which is just an empty new line
    if (line !== '') {
      lineCount++;
    }

    // pushes the line into an array to be processes
    dataArray.push(line);
  });

  // splits the data in each item of the array to have the number pulled out for sorting
  for (let data of dataArray) {
    let numString = data.split(' ');
    data = parseInt(numString[0]);
    if (typeof data === "number") {
      numberArray.push(data);
    }
  }

  // sorts the number array
  numberArray.sort((a, b) => {
    return a - b;
  })

  // finds each of the triangular number of the list
  let numToBeAdded = 0;
  for (let i = 1; numToBeAdded < lineCount; i++) {
    numToBeAdded += i;
    finalNumberArray.push(numToBeAdded);
  }

  // matches the number in the beginning of the dataArray item to the finalArray number/
  decodedArray = dataArray.filter(s => {
    let num = parseInt(s.split(' ')[0]);
    return finalNumberArray.includes(num);
  });

  // does a final sort of the decodedArray
  decodedArray.sort((a, b) => {
    a = parseInt(a.split(' '));
    b = parseInt(b.split(' '));

    return a - b;
  })

  console.log('decoded', decodedArray);

  res.writeHead(200, {'Content-Type': 'text/html'});
  res.write(decodedArray.join('\n'));
  // res.end();
}).listen(8080);
