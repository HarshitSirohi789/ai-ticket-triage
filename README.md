# AI-Powered Support Ticket Triage

## Overview
This project is a full-stack AI-style ticket triage system that classifies support tickets, assigns priority, and stores results locally using rule-based NLP.

## Run Instructions
1. Install Docker
2. Run:
   docker-compose up
3. Open frontend:
   http://localhost:3000

## Architecture
Frontend -> Backend API -> Analyzer Service -> SQLite Database

## Design Decisions
- Rule-based NLP used instead of external AI APIs
- SQLite chosen for lightweight local persistence
- Service layer ensures separation of concerns

## Custom Rule
Security-related keywords like 'hacked' trigger highest priority (P0) because security issues require immediate attention.

## Limitations
- Keyword matching only (not semantic understanding)
- Limited confidence scoring

## Future Improvements
- ML-based classifier
- Better NLP keyword extraction
- Authentication & dashboards

## Reflection
I focused on modular architecture and clarity over UI polish. With more time, I would integrate ML classification and improve scoring accuracy.
