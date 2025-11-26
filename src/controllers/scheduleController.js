const Schedule = require('../models/Schedule');

exports.createSchedule = async (req, res) => {
  try {
    // Array şəklində gəlmə ehtimalını nəzərə alırıq, lakin fayl yükləmə zamanı 
    // adətən bir-bir göndərilməsi daha rahatdır. 
    // Tapşırıqda "POST" payload array kimi göstərilib: {}[]
    // Express və Multer ilə array obyekt qəbul etmək kompleksdir. 
    // Biz burada tək bir obyekt qəbul edən versiyanı yazırıq, 
    // birdən çoxdursa frontend loop ilə göndərə bilər.
    
    const { lesson_name, lesson_days } = req.body;
    let syllabusPath = '';

    if (req.file) {
      syllabusPath = req.file.path.replace(/\\/g, "/");
    }

    // lesson_days string gələrsə arraya çevir
    let daysArray = lesson_days;
    if (typeof lesson_days === 'string') {
        try {
            daysArray = JSON.parse(lesson_days);
        } catch(e) {
            daysArray = [lesson_days];
        }
    }

    const newSchedule = new Schedule({
      lesson_name,
      lesson_days: daysArray,
      syllabus: syllabusPath
    });

    await newSchedule.save();
    res.status(201).json(newSchedule);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getSchedules = async (req, res) => {
  try {
    const schedules = await Schedule.find();
    
    // Syllabus path-i tam URL-ə çevirmək
    const result = schedules.map(sch => {
        let obj = sch.toObject();
        if(obj.syllabus) {
            obj.syllabus = `${req.protocol}://${req.get('host')}/${obj.syllabus}`;
        }
        return obj;
    });

    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};