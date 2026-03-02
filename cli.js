const fs = require('fs');
const { Command} = require('commander');
const program = new Command();

program 
    .name('counter')
    .description("CLI to do file based tasks")
    .version('0.0.1');



    program.command('count_sentences')
        .description('count the number of lines in the file')
        .argument('<file>', 'file to count the number of lines')
        .action((file) => {
            fs.readFile(file, 'utf8', (err, data)=>{
                if (err) {
                    console.log(err);
                } else {
                    const lines = data.split(" ").length;
                    console.log(`There are ${lines} lines in ${file} `);
                }
            });
        });

    program.parse();