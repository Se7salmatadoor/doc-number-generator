# Document Number Generator

A small tool for document controllers: pick the project, originator, discipline, document type, sequence and revision, and get the document number in the usual construction format.

```
PH1-UECC-CIV-DWG-0001-R02
```

No install, no build step, no account. Open `index.html` in any browser and it works, including offline. The interface switches between English and Arabic.

![English interface](screenshot-en.png)

![Arabic interface](screenshot-ar.png)

## Why the number matters

A document number is the only thing that still works when a file is sitting in a shared folder with no context. It says which project the document belongs to, who issued it, which discipline it covers, what kind of document it is, which document it is in the series, and which revision is current. A number built from those parts can be read without opening the file, sorted, filtered, and traced back to a transmittal.

## How to use it

1. Open `index.html` (double-click it, or drag it into a browser tab).
2. Fill the project code and the originator, and pick the discipline and the document type.
3. Set the sequence and the revision.
4. Press **Generate number**. The number appears with each segment labelled.
5. Press **Copy** and paste it into your register, the document title block, or the transmittal.

Every number you generate stays in the list on the page, so you can copy an earlier one again. The list is cleared when you close or reload the page; nothing is saved to a server or sent anywhere.

## The format

```
PROJECT - ORIGINATOR - DISCIPLINE - TYPE - SEQUENCE - REVISION
PH1     - UECC      - CIV        - DWG  - 0001     - R02
```

| Segment | Width | Example | What it holds |
| --- | --- | --- | --- |
| Project | 2–8 characters | `PH1` | Short project code. Keep one code per project and never reuse it. |
| Originator | 2–8 characters | `UECC` | The company or team that issues the document. |
| Discipline | 3 characters | `CIV` | The discipline the document belongs to. |
| Type | 3 characters | `DWG` | What kind of document it is. |
| Sequence | 4 digits | `0001` | The document's place in the series, padded with zeros. |
| Revision | `R` + 2 digits | `R02` | The revision, starting at `R00`. |

Letters and digits only. The tool upper-cases everything and strips spaces and hyphens, so a code typed as `ph 1` becomes `PH1`.

### Discipline codes

| Code | English | العربية |
| --- | --- | --- |
| `CIV` | Civil | مدني |
| `STR` | Structural | إنشائي |
| `ARC` | Architectural | معماري |
| `MEC` | Mechanical | ميكانيكا |
| `ELE` | Electrical | كهرباء |
| `PLA` | Plumbing | صحي |
| `FIR` | Fire Fighting | مكافحة حريق |
| `HVA` | HVAC | تكييف |
| `COM` | Communications / ICT | اتصالات |
| `GAS` | Gas | غاز |
| `QAC` | QA / QC | جودة |
| `HSE` | HSE | سلامة وصحة مهنية |
| `PMT` | Project Management | إدارة المشروع |
| `GEN` | General | عام |

### Document type codes

| Code | English | العربية |
| --- | --- | --- |
| `DWG` | Drawing | لوحة |
| `SHD` | Shop Drawing | رسم تنفيذي |
| `CAL` | Calculation | حسابات |
| `SPC` | Specification | مواصفات |
| `RPT` | Report | تقرير |
| `SCH` | Schedule | جدول زمني |
| `BOQ` | Bill of Quantities | حصر كميات |
| `ITP` | Inspection & Test Plan | خطة فحص واختبار |
| `MIR` | Material Inspection Request | طلب فحص مواد |
| `RFI` | Request for Information | استفسار فني |
| `SUB` | Submittal | مستند مُقدَّم |
| `TRN` | Transmittal | إرسالية |
| `LTR` | Letter | خطاب |
| `MOM` | Minutes of Meeting | محضر اجتماع |
| `NCR` | Non-Conformance Report | تقرير عدم مطابقة |
| `ASB` | As-Built | كما نُفِّذ |
| `TST` | Test Report | تقرير اختبار |

## Behaviour

- **Auto increment.** On by default: after each number the sequence goes up by one, so you can generate a series without retyping. Uncheck it when you want to repeat a sequence.
- **Copy.** The Copy button next to the number, and a Copy button on every row of the list.
- **Session list.** Newest first, with the time each number was generated. Remove a single row with `×`, or clear the whole list.
- **Keyboard.** Enter generates a number from anywhere in the form.
- **Validation.** Project and originator must be 2–8 letters or digits, the sequence 1–9999, the revision 0–99. Bad input is marked on the field with a short message.
- **Language.** The English / العربية switch flips the whole interface, including direction (LTR / RTL). The choice is remembered in the browser. Document numbers stay in Latin characters in both languages, because that is how they are read on site.

## Customising the codes

Everything lives in `app.js`:

- `DISCIPLINES` and `TYPES` — add, remove or rename codes. Each row is `[code, English name, Arabic name]`.
- `buildNumber()` — change the padding or the separator if your client's convention differs (for example `_` instead of `-`, or a two-digit sequence).

If a client hands you their own numbering procedure, follow theirs. This tool produces the common format; it is not a standard.

## Files

```
index.html       the page
styles.css       the styling
app.js           the codes, the logic and the two languages
screenshot-en.png  screenshot of the English interface
screenshot-ar.png  screenshot of the Arabic interface
```

## Limits

- It builds the number. It does not check it against your register, Aconex, SharePoint or a transmittal log, so the sequence is only as good as the number you type or the auto-increment.
- The list lives in the page. Reload and it is empty.
- No bulk generation, no export, no Excel link. One number at a time, on purpose.

## بالعربي

مولّد أرقام المستندات: أداة صفحة واحدة لمراقب المستندات. تختار المشروع والجهة والتخصص ونوع المستند والمسلسل والمراجعة، فيظهر رقم المستند بالصيغة المعتادة في المشاريع:

```
PH1-UECC-CIV-DWG-0001-R02
```

افتح `index.html` في أي متصفح ويعمل بدون إنترنت وبدون تسجيل. الواجهة بالعربي والإنجليزي، وفيها زر نسخ، وزيادة تلقائية للمسلسل بعد كل رقم، وقائمة بكل الأرقام التي أنشأتها في الجلسة.

الرقم مبني من ستة أجزاء: كود المشروع، الجهة المُصدرة، التخصص، نوع المستند، المسلسل بأربعة أرقام، والمراجعة بصيغة R00. لا شيء يُحفظ على سيرفر ولا تخرج أي بيانات من الصفحة. الأداة تُنشئ الرقم فقط، ولا تتحقق من الريجستر أو من Aconex، فالمسلسل مسؤوليتك.
