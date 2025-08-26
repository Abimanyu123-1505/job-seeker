# SwipeHire System Design

## Implementation Approach

We will build SwipeHire as a modern, scalable web application using a microservices architecture to handle the complex requirements of job matching, resume building, and real-time interactions. The system will prioritize mobile-first design with sub-100ms response times for card swiping actions.

### Key Technical Decisions:
- **Frontend**: React 18 with TypeScript and Shadcn-ui for consistent, accessible components
- **Backend**: Node.js with Express for REST APIs and Socket.io for real-time features
- **Database**: PostgreSQL for relational data, Redis for caching and session management
- **Search**: Elasticsearch for advanced job search and matching algorithms
- **File Storage**: AWS S3 for resume documents and company assets
- **Authentication**: JWT with refresh tokens for secure, stateless authentication

### Difficult Points Addressed:
1. **Real-time Card Loading**: Pre-loading 10 cards ahead with intelligent caching
2. **AI Matching Algorithm**: Elasticsearch-based scoring with user behavior learning
3. **Mobile Performance**: Optimized animations using Framer Motion with 60fps target
4. **Scalability**: Horizontal scaling with load balancers and database replication
5. **Resume Generation**: Dynamic PDF generation with multiple templates

## Data Structures and Interfaces

```mermaid
classDiagram
    class User {
        +id: UUID
        +email: string
        +password_hash: string
        +first_name: string
        +last_name: string
        +phone: string
        +location: Location
        +preferences: UserPreferences
        +created_at: DateTime
        +updated_at: DateTime
        +is_active: boolean
        +email_verified: boolean
        +__init__(email: str, password: str)
        +authenticate(password: str) boolean
        +update_profile(data: dict) boolean
        +get_swipe_history() List[SwipeAction]
    }

    class UserPreferences {
        +id: UUID
        +user_id: UUID
        +job_types: List[string]
        +salary_min: number
        +salary_max: number
        +location_radius: number
        +remote_ok: boolean
        +industries: List[string]
        +experience_level: string
        +__init__(user_id: UUID)
        +update_preferences(data: dict) boolean
        +get_matching_criteria() dict
    }

    class Resume {
        +id: UUID
        +user_id: UUID
        +title: string
        +personal_info: PersonalInfo
        +summary: string
        +experiences: List[WorkExperience]
        +educations: List[Education]
        +skills: List[Skill]
        +additional_sections: dict
        +template_id: UUID
        +created_at: DateTime
        +updated_at: DateTime
        +is_active: boolean
        +__init__(user_id: UUID, title: str)
        +generate_pdf() bytes
        +update_section(section: str, data: dict) boolean
        +validate_completeness() boolean
    }

    class Job {
        +id: UUID
        +employer_id: UUID
        +title: string
        +description: string
        +requirements: List[string]
        +salary_min: number
        +salary_max: number
        +location: Location
        +job_type: string
        +industry: string
        +experience_level: string
        +benefits: List[string]
        +created_at: DateTime
        +expires_at: DateTime
        +is_active: boolean
        +view_count: number
        +application_count: number
        +__init__(employer_id: UUID, title: str)
        +calculate_match_score(user: User) number
        +increment_views() void
        +get_applications() List[Application]
    }

    class SwipeAction {
        +id: UUID
        +user_id: UUID
        +job_id: UUID
        +action: string
        +timestamp: DateTime
        +match_score: number
        +__init__(user_id: UUID, job_id: UUID, action: str)
        +is_right_swipe() boolean
        +create_application() Application
    }

    class Application {
        +id: UUID
        +user_id: UUID
        +job_id: UUID
        +resume_id: UUID
        +status: string
        +cover_letter: string
        +applied_at: DateTime
        +updated_at: DateTime
        +employer_notes: string
        +__init__(user_id: UUID, job_id: UUID, resume_id: UUID)
        +update_status(status: str) boolean
        +get_timeline() List[StatusChange]
        +send_notification() void
    }

    class Employer {
        +id: UUID
        +company_name: string
        +email: string
        +password_hash: string
        +company_description: string
        +website: string
        +industry: string
        +size: string
        +location: Location
        +logo_url: string
        +verified: boolean
        +created_at: DateTime
        +__init__(company_name: str, email: str)
        +post_job(job_data: dict) Job
        +get_applications(job_id: UUID) List[Application]
        +update_application_status(app_id: UUID, status: str) boolean
    }

    class MatchingService {
        +calculate_job_score(user: User, job: Job) number
        +get_recommended_jobs(user_id: UUID, limit: int) List[Job]
        +update_user_preferences(user_id: UUID, swipe_data: SwipeAction) void
        +train_model(user_interactions: List[SwipeAction]) void
    }

    class ResumeBuilder {
        +create_resume(user_id: UUID, template_id: UUID) Resume
        +update_section(resume_id: UUID, section: str, data: dict) boolean
        +generate_pdf(resume_id: UUID) bytes
        +get_templates() List[ResumeTemplate]
        +validate_resume(resume: Resume) ValidationResult
    }

    class AuthenticationService {
        +register(email: str, password: str) User
        +login(email: str, password: str) AuthToken
        +refresh_token(refresh_token: str) AuthToken
        +logout(user_id: UUID) boolean
        +verify_email(token: str) boolean
        +reset_password(email: str) boolean
    }

    class NotificationService {
        +send_application_update(application: Application) void
        +send_match_notification(user_id: UUID, job: Job) void
        +send_email(to: str, template: str, data: dict) void
        +create_push_notification(user_id: UUID, message: str) void
    }

    User ||--|| UserPreferences : has
    User ||--o{ Resume : creates
    User ||--o{ SwipeAction : performs
    User ||--o{ Application : submits
    Job ||--o{ SwipeAction : receives
    Job ||--o{ Application : has
    Job }o--|| Employer : posted_by
    Application }o--|| Resume : uses
    SwipeAction ||--o| Application : creates
```

## Program Call Flow

```mermaid
sequenceDiagram
    participant U as User
    participant FE as Frontend
    participant API as API Gateway
    participant Auth as AuthService
    participant MS as MatchingService
    participant JS as JobService
    participant RS as ResumeService
    participant AS as ApplicationService
    participant NS as NotificationService
    participant DB as Database
    participant ES as Elasticsearch
    participant Cache as Redis

    Note over U, Cache: User Registration & Login Flow
    U->>FE: Register/Login
    FE->>API: POST /auth/register
    API->>Auth: register(email, password)
    Auth->>DB: INSERT user
    Auth->>NS: send_verification_email()
    Auth-->>API: return AuthToken
    API-->>FE: return token + user_data
    FE-->>U: redirect to dashboard

    Note over U, Cache: Job Card Loading & Swiping Flow
    U->>FE: Load job cards
    FE->>API: GET /jobs/recommendations
    API->>Auth: verify_token()
    API->>Cache: get_cached_recommendations(user_id)
    alt Cache Miss
        API->>MS: get_recommended_jobs(user_id, 10)
        MS->>ES: search jobs with user preferences
        ES->>DB: fetch job details
        DB-->>ES: job data
        ES-->>MS: ranked job list
        MS->>Cache: cache_recommendations(user_id, jobs)
        MS-->>API: job recommendations
    else Cache Hit
        Cache-->>API: cached jobs
    end
    API-->>FE: job cards data
    FE-->>U: display job cards

    Note over U, Cache: Swipe Action Processing
    U->>FE: Swipe right on job
    FE->>API: POST /swipes
    API->>JS: record_swipe(user_id, job_id, "right")
    JS->>DB: INSERT swipe_action
    JS->>MS: update_user_preferences(swipe_data)
    MS->>Cache: update_preference_cache()
    
    alt Auto-apply enabled
        JS->>AS: create_application(user_id, job_id)
        AS->>RS: get_active_resume(user_id)
        RS->>DB: SELECT resume
        DB-->>RS: resume data
        AS->>DB: INSERT application
        AS->>NS: send_application_notification()
        NS->>DB: log notification
        NS-->>AS: notification sent
        AS-->>JS: application created
    end
    
    JS-->>API: swipe recorded
    API-->>FE: success response
    FE-->>U: show success animation

    Note over U, Cache: Resume Building Flow
    U->>FE: Access resume builder
    FE->>API: GET /resumes/templates
    API->>RS: get_templates()
    RS->>DB: SELECT templates
    DB-->>RS: template list
    RS-->>API: templates
    API-->>FE: template options
    U->>FE: Select template & enter data
    FE->>API: POST /resumes
    API->>RS: create_resume(user_id, data)
    RS->>DB: INSERT resume
    RS->>Cache: cache_resume(resume_id)
    RS-->>API: resume created
    API-->>FE: success + resume_id
    
    Note over U, Cache: PDF Generation
    U->>FE: Generate PDF
    FE->>API: GET /resumes/{id}/pdf
    API->>RS: generate_pdf(resume_id)
    RS->>Cache: get_cached_pdf(resume_id)
    alt Cache Miss
        RS->>DB: SELECT resume_data
        DB-->>RS: complete resume
        RS->>RS: render_pdf_template()
        RS->>Cache: cache_pdf(resume_id, pdf_bytes)
    end
    RS-->>API: PDF bytes
    API-->>FE: PDF download
    FE-->>U: PDF file

    Note over U, Cache: Application Tracking
    U->>FE: View applications
    FE->>API: GET /applications
    API->>AS: get_user_applications(user_id)
    AS->>DB: SELECT applications with job details
    DB-->>AS: application list
    AS-->>API: applications data
    API-->>FE: applications
    FE-->>U: application dashboard

    Note over U, Cache: Real-time Notifications
    NS->>NS: application_status_changed()
    NS->>FE: WebSocket notification
    FE->>U: Show notification popup
    NS->>Cache: update_notification_count()
```

## Anything UNCLEAR

The following aspects need clarification for complete implementation:

1. **Payment Integration**: The PRD mentions employer revenue but doesn't specify payment processing requirements. Should we integrate Stripe/PayPal for subscription management?

2. **Job Data Sources**: While third-party job board integration is mentioned, the specific APIs and data formats need to be defined. Do we need to handle rate limiting and API costs?

3. **AI Model Training**: The matching algorithm requires machine learning capabilities. Should we use cloud ML services (AWS SageMaker) or build custom models?

4. **Geographic Scope**: The system needs to handle location-based matching. Should we support international job postings from day one or focus on specific regions?

5. **Resume Templates**: How many resume templates should be supported initially? Should we allow custom template uploads?

6. **Data Privacy Compliance**: With GDPR and CCPA requirements, what level of data anonymization is needed for the matching algorithms?

7. **Employer Verification**: The system mentions employer verification but doesn't detail the process. Should this be manual review or automated?

8. **File Upload Limits**: What are the maximum file sizes for resume uploads and company logos?

9. **Email Templates**: The notification system needs predefined email templates for different scenarios. Should these be customizable per employer?

10. **API Rate Limiting**: What are the appropriate rate limits for different user types (job seekers vs employers) and endpoints?