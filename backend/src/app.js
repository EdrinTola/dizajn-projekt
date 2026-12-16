const express = require('express');
const authController = require('./common/auth/AuthController');
const staffDirectory = require('./common/staff/StaffDirectory');
const { errorHandler } = require('./common/errors');

// M1
const MembershipRepository = require('./data/membership/MembershipRepository');
const MembershipService = require('./business/membership/MembershipService');
const FakeMembershipProvider = require('./business/membership/FakeMembershipProvider');
const membershipController = require('./presentation/membership/MembershipController');
const CashPayment = require('./business/membership/CashPayment');
const CardPayment = require('./business/membership/CardPayment');

// M2
const ScheduleRepository = require('./data/booking/ScheduleRepository');
const ReservationRepository = require('./data/booking/ReservationRepository');
const ConflictChecker = require('./business/booking/ConflictChecker');
const ScheduleService = require('./business/booking/ScheduleService');
const BookingService = require('./business/booking/BookingService');
const ActiveMembershipRule = require('./business/booking/ActiveMembershipRule');
const ClassOpenRule = require('./business/booking/ClassOpenRule');
const NoDuplicateRule = require('./business/booking/NoDuplicateRule');
const scheduleController = require('./presentation/booking/ScheduleController');
const bookingController = require('./presentation/booking/BookingController');

const app = express();
app.use(express.json());

// ---- Lidhja e moduleve (këtu ndërtohen objektet) ----
const membershipService = new MembershipService(
  new MembershipRepository(),
  new Map([['KESH', new CashPayment()], ['KARTELE', new CardPayment()]]),
);
// Kur M1 të jetë gati: const membershipProvider = membershipService;
const membershipProvider = new FakeMembershipProvider();

const scheduleRepo = new ScheduleRepository();
const reservationRepo = new ReservationRepository();
const scheduleService = new ScheduleService(scheduleRepo, reservationRepo, new ConflictChecker(scheduleRepo), staffDirectory);
const bookingService = new BookingService(
  reservationRepo,
  scheduleService,
  [new ActiveMembershipRule(membershipProvider), new ClassOpenRule(), new NoDuplicateRule(reservationRepo)],
  membershipProvider,
);

app.use('/api/auth', authController);
app.use('/api/membership', membershipController(membershipService));
app.use('/api/booking', scheduleController(scheduleService));
app.use('/api/booking', bookingController(bookingService));
app.use(errorHandler);

module.exports = app;
