import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { CalpifService } from 'src/app/shared/services/calpif.service';

type Language = 'en' | 'mr' | 'hi';

interface FeedbackLabels {
  title: string;
  languageLabel: string;
  sectionTitle: string;
  questionsTitle: string;
  parentName: string;
  mobileNo: string;
  studentName: string;
  grade: string;
  location: string;
  centerName: string;
  schoolName: string;
  selectSchoolPlaceholder: string;
  q1: string;
  q1Yes: string;
  q1No: string;
  q2: string;
  q3: string;
  q4: string;
  q5: string;
  yes: string;
  no: string;
  submit: string;
  submitting: string;
  submittedMessage: string;
  requiredMsg: string;
  mobileInvalidMsg: string;
}

@Component({
  selector: 'app-parentsorientationsession',
  templateUrl: './parentsorientationsession.component.html',
  styleUrls: ['./parentsorientationsession.component.scss']
})
export class ParentsorientationsessionComponent implements OnInit, OnDestroy {
  feedbackForm!: FormGroup;
  isSubmitting = false;
  submitted = false;
  currentLang: Language = 'en';
  centerId = '';
  schoolList: { label: string; value: string }[] = [];
  statusMessage = '';
  isDuplicate = false;
  errorMessage = '';

  private messageTimeoutId: ReturnType<typeof setTimeout> | null = null;
  private readonly messageDurationMs = 5000; // 5 seconds

  readonly translations: Record<Language, FeedbackLabels> = {
    en: {
      title: 'Parent Feedback – Programme Orientation Session',
      languageLabel: 'Select Language',
      sectionTitle: 'Parent & Student Details',
      questionsTitle: 'Orientation Session Feedback',
      parentName: "Parent’s Name",
      mobileNo: 'Mobile Number',
      studentName: 'Student Name',
      grade: 'Grade',
      location: 'Location',
      centerName: 'Center Name',
      schoolName: 'School Name',
      selectSchoolPlaceholder: 'Select a School',
      q1: '1. Before attending this session, were you aware that this programme was being conducted at your child’s school?',
      q1Yes: 'Yes, I was aware.',
      q1No: 'No, I was not aware.',
      q2: '2. Did you understand the purpose of the FLN & STEM programme?',
      q3: '3. Are you aware of the course content that your child will be learning through this programme?',
      q4: '4. Was this orientation session useful and informative?',
      q5: '5. Will you use the Digital Sakshar App?',
      yes: 'Yes',
      no: 'No',
      submit: 'Submit Feedback',
      submitting: 'Submitting...',
      submittedMessage: 'Thank you! Your feedback has been submitted successfully.',
      requiredMsg: 'This field is required',
      mobileInvalidMsg: 'Enter a valid 10-digit mobile number'
    },
    mr: {
      title: 'पालक अभिप्राय – कार्यक्रम परिचय सत्र',
      languageLabel: 'भाषा निवडा',
      sectionTitle: 'पालक आणि विद्यार्थ्याचा तपशील',
      questionsTitle: 'परिचय सत्र अभिप्राय',
      parentName: 'पालकांचे नाव',
      mobileNo: 'मोबाईल क्रमांक',
      studentName: 'विद्यार्थ्याचे नाव',
      grade: 'इयत्ता',
      location: 'ठिकाण',
      centerName: 'केंद्राचे नाव',
      schoolName: 'शाळेचे नाव',
      selectSchoolPlaceholder: 'शाळा निवडा',
      q1: '१. या सत्राला उपस्थित राहण्यापूर्वी आपल्या मुलाच्या शाळेत हा कार्यक्रम राबविण्यात येत आहे, याची आपल्याला माहिती होती का?',
      q1Yes: 'होय, मला माहिती होती.',
      q1No: 'नाही, मला माहिती नव्हती.',
      q2: '२. FLN आणि STEM कार्यक्रमाचा उद्देश आपल्याला समजला का?',
      q3: '३. या कार्यक्रमाद्वारे आपल्या मुलाला कोणता अभ्यासक्रम शिकवला जाणार आहे, याची आपल्याला माहिती आहे का?',
      q4: '४. हे परिचय सत्र आपल्यासाठी उपयुक्त आणि माहितीपूर्ण होते का?',
      q5: '५. आपण डिजिटल साक्षर ॲपचा वापर करणार आहात का?',
      yes: 'होय',
      no: 'नाही',
      submit: 'अभिप्राय सबमिट करा',
      submitting: 'सबमिट होत आहे...',
      submittedMessage: 'धन्यवाद! आपला अभिप्राय यशस्वीरित्या नोंदवला गेला आहे.',
      requiredMsg: 'ही माहिती आवश्यक आहे',
      mobileInvalidMsg: 'कृपया १० अंकी वैध मोबाईल क्रमांक प्रविष्ट करा'
    },
    hi: {
      title: 'अभिभावक फ़ीडबैक — परिचय सत्र',
      languageLabel: 'भाषा चुनें',
      sectionTitle: 'अभिभावक एवं विद्यार्थी विवरण',
      questionsTitle: 'परिचय सत्र फ़ीडबैक',
      parentName: 'अभिभावक का नाम',
      mobileNo: 'मोबाइल नंबर',
      studentName: 'विद्यार्थी का नाम',
      grade: 'कक्षा',
      location: 'स्थान',
      centerName: 'केंद्र का नाम',
      schoolName: 'विद्यालय का नाम',
      selectSchoolPlaceholder: 'विद्यालय चुनें',
      q1: '१. इस सत्र में भाग लेने से पहले, क्या आपको जानकारी थी कि आपके बच्चे के विद्यालय में यह कार्यक्रम चलाया जा रहा है?',
      q1Yes: 'हाँ, मुझे जानकारी थी।',
      q1No: 'नहीं, मुझे जानकारी नहीं थी।',
      q2: '२. क्या आपको FLN एवं STEM कार्यक्रम का उद्देश्य समझ आया?',
      q3: '३. क्या आपको इस कार्यक्रम के माध्यम से आपके बच्चे द्वारा सीखी जाने वाली विषय-वस्तु (कोर्स सामग्री) की जानकारी है?',
      q4: '४. क्या यह परिचय सत्र (ओरिएंटेशन सेशन) उपयोगी और जानकारीपूर्ण रहा?',
      q5: '५. क्या आप डिजिटल साक्षर ऐप (Digital Sakshar App) का उपयोग करेंगे?',
      yes: 'हाँ',
      no: 'नहीं',
      submit: 'फ़ीडबैक भेजें',
      submitting: 'भेजा जा रहा है...',
      submittedMessage: 'धन्यवाद! आपका फ़ीडबैक सफलतापूर्वक दर्ज कर लिया गया है।',
      requiredMsg: 'यह फ़ील्ड आवश्यक है',
      mobileInvalidMsg: 'कृपया 10 अंकों का मान्य मोबाइल नंबर दर्ज करें'
    }
  };

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private service: CalpifService,
  ) { }

  ngOnInit(): void {
    this.feedbackForm = this.fb.group({
      parentName: ['', Validators.required],
      mobileno: ['', [Validators.required, Validators.pattern('^[6-9][0-9]{9}$')]],
      studentName: ['', Validators.required],
      grade: ['', Validators.required],
      location: ['', Validators.required],
      centerName: ['', Validators.required],
      schoolName: ['', Validators.required],
      q1Aware: [null, Validators.required],
      q2Purpose: [null, Validators.required],
      q3Content: [null, Validators.required],
      q4Useful: [null, Validators.required],
      q5UseApp: [null, Validators.required],
    });

    this.centerId = this.route.snapshot.params['id'];

    this.service.FillDropDown('Center', 'centname', 'centid', `where centid = '${this.centerId}'`).subscribe((res: any) => {
      this.feedbackForm.patchValue({
        centerName: res?.[0]?.column1 || ''
      });
    });

    this.service.FillDropDown('Center', 'city', 'city', `where centid = '${this.centerId}'`).subscribe((res: any) => {
      this.feedbackForm.patchValue({
        location: res?.[0]?.column1 || ''
      });
    });

    this.service.FillDropDown('School', 'schoolname', 'schoolid', `where centid = '${this.centerId}'`).subscribe((res: any) => {
      this.schoolList = (res || []).map((item: any) => ({
        label: item.column1,
        value: item.column2
      }));
    });
  }

  ngOnDestroy(): void {
    this.clearMessageTimer();
  }

  get f() {
    return this.feedbackForm.controls;
  }

  get t(): FeedbackLabels {
    return this.translations[this.currentLang];
  }

  switchLanguage(lang: Language): void {
    this.currentLang = lang;
  }

  private toYesNoString(val: boolean | null): string | null {
    if (val === true) return 'Yes';
    if (val === false) return 'No';
    return null;
  }

  private clearMessageTimer(): void {
    if (this.messageTimeoutId !== null) {
      clearTimeout(this.messageTimeoutId);
      this.messageTimeoutId = null;
    }
  }

  private resetFeedbackMessages(): void {
    this.clearMessageTimer();
    this.submitted = false;
    this.isDuplicate = false;
    this.statusMessage = '';
    this.errorMessage = '';
  }

  private scheduleMessageClear(delayMs: number = this.messageDurationMs): void {
    this.clearMessageTimer();
    this.messageTimeoutId = setTimeout(() => {
      this.submitted = false;
      this.isDuplicate = false;
      this.statusMessage = '';
      this.errorMessage = '';
      this.messageTimeoutId = null;
    }, delayMs);
  }

  submitForm(): void {
    if (this.feedbackForm.invalid || this.isSubmitting) {
      this.feedbackForm.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;
    this.resetFeedbackMessages();

    const raw = this.feedbackForm.getRawValue();
    const selectedSchool = this.schoolList.find(s => s.value === raw.schoolName);
    const nowIso = new Date().toISOString();

    const payload = {
      id: 0,
      state: '',
      district: '',
      city: '',
      location: raw.location,
      centid: this.centerId || '',
      centname: raw.centerName || '',
      schoolid: raw.schoolName || '',
      schoolname: selectedSchool?.label || '',
      parentname: raw.parentName,
      studentname: raw.studentName,
      grade: raw.grade,
      mobileno: raw.mobileno,
      email: '',
      q1: this.toYesNoString(raw.q1Aware),
      q2: this.toYesNoString(raw.q2Purpose),
      q3: this.toYesNoString(raw.q3Content),
      q4: this.toYesNoString(raw.q4Useful),
      q5: this.toYesNoString(raw.q5UseApp),
      q6: null,
      q7: null,
      q8: null,
      q9: null,
      q10: null,
      createdby: raw.studentName || raw.parentName || '',
      createdon: nowIso,
      updateby: '',
      updateon: nowIso,
      partnerid: '',
      partnername: '',
      pgid: ''
    };

    this.service.InsertParentFeedback(payload).subscribe({
      next: (res: string) => {
        this.isSubmitting = false;
        const msg = (res || '').trim();

        if (msg.toLowerCase().includes('already registered')) {
          this.isDuplicate = true;
          this.statusMessage = msg;
        } else if (msg.toLowerCase().startsWith('error') || msg === 'Invalid Data') {
          this.errorMessage = msg;
        } else {
          this.submitted = true;
          this.statusMessage = msg || this.t.submittedMessage;
          this.feedbackForm.reset({
            location: raw.location,
            centerName: raw.centerName,
            schoolName: ''
          });
        }

        this.scheduleMessageClear();
      },
      error: (err) => {
        console.error('InsertParentFeedback error:', err);
        this.isSubmitting = false;
        this.errorMessage = 'Unable to submit feedback. Please try again.';
        this.scheduleMessageClear();
      }
    });
  }
}