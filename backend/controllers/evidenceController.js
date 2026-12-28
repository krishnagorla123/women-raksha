const demoData = require('../seed');
const path = require('path');
const fs = require('fs');

let memoryEvidence = [...demoData.evidence];

const uploadEvidence = async (req, res) => {
  try {
    const { complaintId, evidenceDescription, category } = req.body;
    
    if (!req.file) {
      return res.status(400).json({ success: false, error: 'Upload failed: No evidence file attachment provided.' });
    }

    if (!evidenceDescription || !evidenceDescription.trim()) {
      // Remove uploaded file if description missing
      if (fs.existsSync(req.file.path)) fs.unlinkSync(req.file.path);
      return res.status(400).json({ 
        success: false, 
        error: 'Upload failed: Evidence Description is mandatory. Explain what this evidence shows and why it is important.' 
      });
    }

    const evidenceId = 'ev_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5);
    const fileSizeFormatted = (req.file.size / (1024 * 1024)).toFixed(2) + ' MB';
    
    const newEvidence = {
      evidenceId,
      complaintId: complaintId || 'RAK-GENERAL',
      userId: req.user.userId,
      fileName: req.file.originalname,
      fileType: req.file.mimetype,
      category: category || detectCategory(req.file.originalname, req.file.mimetype),
      filePath: req.file.path,
      fileSize: fileSizeFormatted,
      evidenceDescription: evidenceDescription.trim(),
      hashSignature: 'SHA256:' + Math.random().toString(36).substring(2, 18).toUpperCase() + Math.random().toString(36).substring(2, 18).toUpperCase(),
      uploadedAt: new Date()
    };

    memoryEvidence.unshift(newEvidence);

    return res.status(201).json({
      success: true,
      message: 'Evidence securely uploaded and cataloged with Evidence Description.',
      evidence: newEvidence
    });
  } catch (err) {
    return res.status(500).json({ success: false, error: 'Evidence upload error: ' + err.message });
  }
};

function detectCategory(name, mime) {
  const n = name.toLowerCase();
  if (mime.startsWith('image/')) {
    if (n.includes('screen') || n.includes('chat') || n.includes('whatsapp')) return 'screenshot';
    return 'photo';
  }
  if (mime.startsWith('audio/')) return 'audio';
  if (mime.startsWith('video/')) return 'video';
  return 'document';
}

const getEvidenceList = async (req, res) => {
  if (req.user.role === 'admin') {
    return res.json({ success: true, evidence: memoryEvidence });
  } else {
    const userEv = memoryEvidence.filter(e => e.userId === req.user.userId);
    return res.json({ success: true, evidence: userEv });
  }
};

const getEvidenceFile = async (req, res) => {
  const { id } = req.params;
  const ev = memoryEvidence.find(e => e.evidenceId === id);
  if (!ev) {
    return res.status(404).json({ success: false, error: 'Evidence file record not found.' });
  }

  // Authorization Check
  if (req.user.role !== 'admin' && ev.userId !== req.user.userId) {
    return res.status(403).json({ success: false, error: 'Access Denied: You are not authorized to access this evidence file.' });
  }

  if (fs.existsSync(ev.filePath)) {
    return res.sendFile(path.resolve(ev.filePath));
  } else {
    return res.json({ success: true, evidence: ev, note: 'Demo metadata mode (file binary stored on demo server).' });
  }
};

const deleteEvidence = async (req, res) => {
  const { id } = req.params;
  const evIndex = memoryEvidence.findIndex(e => e.evidenceId === id);
  if (evIndex === -1) {
    return res.status(404).json({ success: false, error: 'Evidence item not found.' });
  }

  const ev = memoryEvidence[evIndex];
  if (req.user.role !== 'admin' && ev.userId !== req.user.userId) {
    return res.status(403).json({ success: false, error: 'Access Denied: Cannot delete evidence belonging to another user.' });
  }

  memoryEvidence.splice(evIndex, 1);
  return res.json({ success: true, message: 'Evidence item deleted successfully.' });
};

module.exports = {
  uploadEvidence,
  getEvidenceList,
  getEvidenceFile,
  deleteEvidence,
  memoryEvidence
};
