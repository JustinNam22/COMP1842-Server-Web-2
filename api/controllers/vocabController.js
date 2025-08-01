const mongoose = require('mongoose');
const Vocab = mongoose.model('Vocab');

// Lấy toàn bộ
exports.list_all_words = (req, res) => {
    Vocab.find({}, (err, words) => {
        if (err) res.send(err);
        res.json(words);
    });
};

// Tạo mới
exports.create_a_word = (req, res) => {
    const newWord = new Vocab(req.body);
    newWord.save((err, word) => {
        if (err) res.send(err);
        res.json(word);
    });
};

// Lấy 1
exports.read_a_word = (req, res) => {
    Vocab.findById(req.params.wordId, (err, word) => {
        if (err) res.send(err);
        res.json(word);
    });
};

// Cập nhật
exports.update_a_word = (req, res) => {
    Vocab.findOneAndUpdate(
        { _id: req.params.wordId },
        req.body,
        { new: true },
        (err, word) => {
            if (err) res.send(err);
            res.json(word);
        }
    );
};

// Xoá
exports.delete_a_word = (req, res) => {
    Vocab.deleteOne({ _id: req.params.wordId }, err => {
        if (err) res.send(err);
        res.json({
            message: 'Word successfully deleted.',
            _id: req.params.wordId
        });
    });
};

// Tìm kiếm theo name hoặc ID
exports.getStudent = async (req, res) => {
    const { name, id } = req.query;

    try {
        let student;

        if (name) {
            student = await Vocab.find({
                Name: { $regex: name, $options: 'i' } // gần đúng tên
            });
        } else if (id) {
            student = await Vocab.findOne({ ID: id }); // chính xác mã số
        }

        if (student) {
            res.json(student);
        } else {
            res.json(null);
        }
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};
